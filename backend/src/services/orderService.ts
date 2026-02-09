import db from '../config/database';
import { Order } from '../models/Order';
import { Product } from '../models/Product';
import { Cart } from '../models/Cart';
import { ApiError } from '../utils/ApiError';
import { simulatePayment } from '../utils/paymentSimulator';

interface OrderItemInput {
  productId: number;
  size: string;
  quantity: number;
}

interface CreateOrderInput {
  userId?: number;
  guestEmail?: string;
  items: OrderItemInput[];
  shipping: {
    firstName: string;
    lastName: string;
    address1: string;
    address2?: string;
    city: string;
    postalCode: string;
    country: string;
  };
  payment: {
    cardLastFour: string;
  };
}

export class OrderService {
  static async createOrder(input: CreateOrderInput) {
    // Validate items and calculate total
    let totalAmount = 0;
    const orderItems: {
      product_id: number;
      product_name: string;
      product_price: number;
      size: string;
      quantity: number;
      subtotal: number;
    }[] = [];

    for (const item of input.items) {
      const product = db.products.find(p => p.id === item.productId);
      if (!product) {
        throw ApiError.badRequest(`Product with ID ${item.productId} not found`);
      }

      // Check stock
      const sizeData = db.productSizes.find(
        s => s.product_id === item.productId && s.size === item.size
      );
      if (!sizeData || sizeData.stock < item.quantity) {
        throw ApiError.badRequest(`Insufficient stock for ${product.name} in size ${item.size}`);
      }

      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;

      orderItems.push({
        product_id: item.productId,
        product_name: product.name,
        product_price: product.price,
        size: item.size,
        quantity: item.quantity,
        subtotal,
      });
    }

    // Add shipping cost
    const shippingCost = totalAmount >= 100 ? 0 : 9.99;
    totalAmount += shippingCost;

    // Simulate payment
    const paymentResult = await simulatePayment(input.payment.cardLastFour);

    if (!paymentResult.approved) {
      throw ApiError.badRequest(paymentResult.message);
    }

    // Decrement stock
    for (const item of input.items) {
      const sizeData = db.productSizes.find(
        s => s.product_id === item.productId && s.size === item.size
      );
      if (sizeData) {
        sizeData.stock -= item.quantity;
      }
    }

    // Create order
    const orderId = await Order.create({
      user_id: input.userId,
      guest_email: input.guestEmail,
      total_amount: totalAmount,
      shipping_first_name: input.shipping.firstName,
      shipping_last_name: input.shipping.lastName,
      shipping_address1: input.shipping.address1,
      shipping_address2: input.shipping.address2,
      shipping_city: input.shipping.city,
      shipping_postal: input.shipping.postalCode,
      shipping_country: input.shipping.country,
      payment_last_four: input.payment.cardLastFour,
      payment_status: 'approved',
    });

    // Insert order items
    for (const item of orderItems) {
      await Order.addItem({
        order_id: orderId,
        ...item,
      });
    }

    // Clear user cart if authenticated
    if (input.userId) {
      const cart = db.carts.find(c => c.user_id === input.userId);
      if (cart) {
        await Cart.clearCart(cart.id);
      }
    }

    return {
      orderId,
      totalAmount,
      shippingCost,
      paymentStatus: 'approved',
      transactionId: paymentResult.transactionId,
    };
  }

  static async getUserOrders(userId: number) {
    const orders = await Order.findByUserId(userId);
    return orders;
  }

  static async getOrderById(orderId: number, userId?: number) {
    const order = await Order.findById(orderId);
    if (!order) throw ApiError.notFound('Order not found');
    if (userId && order.user_id !== userId) throw ApiError.forbidden('Access denied');

    const items = await Order.getItems(orderId);
    return { ...order, items };
  }
}
