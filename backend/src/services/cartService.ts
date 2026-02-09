import { Cart } from '../models/Cart';
import { Product } from '../models/Product';
import { ApiError } from '../utils/ApiError';

export class CartService {
  static async getCart(userId: number) {
    const items = await Cart.getItems(userId);
    const total = items.reduce((sum, item) => sum + (item.product_price || 0) * item.quantity, 0);
    return { items, total, itemCount: items.reduce((sum, item) => sum + item.quantity, 0) };
  }

  static async addItem(userId: number, productId: number, size: string, quantity: number) {
    const product = await Product.findById(productId);
    if (!product) throw ApiError.notFound('Product not found');

    const sizes = await Product.getSizes(productId);
    const sizeData = sizes.find((s) => s.size === size);
    if (!sizeData) throw ApiError.badRequest('Invalid size for this product');
    if (sizeData.stock < quantity) throw ApiError.badRequest('Not enough stock available');

    const cartId = await Cart.getOrCreateCart(userId);
    await Cart.addItem(cartId, productId, size, quantity);

    return this.getCart(userId);
  }

  static async updateItem(userId: number, itemId: number, quantity: number) {
    if (quantity < 1) throw ApiError.badRequest('Quantity must be at least 1');

    const cartId = await Cart.getOrCreateCart(userId);
    await Cart.updateItemQuantity(itemId, cartId, quantity);

    return this.getCart(userId);
  }

  static async removeItem(userId: number, itemId: number) {
    const cartId = await Cart.getOrCreateCart(userId);
    await Cart.removeItem(itemId, cartId);

    return this.getCart(userId);
  }

  static async clearCart(userId: number) {
    const cartId = await Cart.getOrCreateCart(userId);
    await Cart.clearCart(cartId);
  }

  static async mergeCart(userId: number, items: { productId: number; size: string; quantity: number }[]) {
    const cartId = await Cart.getOrCreateCart(userId);

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (product) {
        await Cart.addItem(cartId, item.productId, item.size, item.quantity);
      }
    }

    return this.getCart(userId);
  }
}
