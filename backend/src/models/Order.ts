import db from '../config/database';

export interface IOrder {
  id: number;
  user_id: number | null;
  guest_email: string | null;
  status: string;
  total_amount: number;
  shipping_first_name: string;
  shipping_last_name: string;
  shipping_address1: string;
  shipping_address2: string | null;
  shipping_city: string;
  shipping_postal: string;
  shipping_country: string;
  payment_last_four: string;
  payment_status: string;
  created_at: Date;
  updated_at: Date;
}

export interface IOrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  product_price: number;
  size: string;
  quantity: number;
  subtotal: number;
}

export class Order {
  static async create(data: {
    user_id?: number;
    guest_email?: string;
    total_amount: number;
    shipping_first_name: string;
    shipping_last_name: string;
    shipping_address1: string;
    shipping_address2?: string;
    shipping_city: string;
    shipping_postal: string;
    shipping_country: string;
    payment_last_four: string;
    payment_status: string;
  }): Promise<number> {
    const id = db.getNextId('orders');
    db.orders.push({
      id,
      user_id: data.user_id || null,
      guest_email: data.guest_email || null,
      status: 'paid',
      total_amount: data.total_amount,
      shipping_first_name: data.shipping_first_name,
      shipping_last_name: data.shipping_last_name,
      shipping_address1: data.shipping_address1,
      shipping_address2: data.shipping_address2 || null,
      shipping_city: data.shipping_city,
      shipping_postal: data.shipping_postal,
      shipping_country: data.shipping_country,
      payment_last_four: data.payment_last_four,
      payment_status: data.payment_status,
      created_at: new Date(),
      updated_at: new Date(),
    });
    return id;
  }

  static async addItem(data: {
    order_id: number;
    product_id: number;
    product_name: string;
    product_price: number;
    size: string;
    quantity: number;
    subtotal: number;
  }): Promise<void> {
    db.orderItems.push({
      id: db.getNextId('orderItems'),
      ...data,
    });
  }

  static async findById(id: number): Promise<IOrder | null> {
    return db.orders.find(o => o.id === id) || null;
  }

  static async findByUserId(userId: number): Promise<IOrder[]> {
    return db.orders
      .filter(o => o.user_id === userId)
      .sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
  }

  static async getItems(orderId: number): Promise<IOrderItem[]> {
    return db.orderItems.filter(oi => oi.order_id === orderId);
  }
}
