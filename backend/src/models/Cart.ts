import db from '../config/database';

export interface ICartItem {
  id: number;
  cart_id: number;
  product_id: number;
  size: string;
  quantity: number;
  product_name?: string;
  product_price?: number;
  product_image?: string;
}

export class Cart {
  static async getOrCreateCart(userId: number): Promise<number> {
    const existing = db.carts.find(c => c.user_id === userId);
    if (existing) return existing.id;

    const id = db.getNextId('carts');
    db.carts.push({ id, user_id: userId, created_at: new Date(), updated_at: new Date() });
    return id;
  }

  static async getItems(userId: number): Promise<ICartItem[]> {
    const cart = db.carts.find(c => c.user_id === userId);
    if (!cart) return [];

    return db.cartItems
      .filter(ci => ci.cart_id === cart.id)
      .map(ci => {
        const product = db.products.find(p => p.id === ci.product_id);
        return {
          ...ci,
          product_name: product?.name,
          product_price: product?.price,
          product_image: product?.image_url,
        };
      });
  }

  static async addItem(cartId: number, productId: number, size: string, quantity: number): Promise<number> {
    const existing = db.cartItems.find(
      ci => ci.cart_id === cartId && ci.product_id === productId && ci.size === size
    );

    if (existing) {
      existing.quantity += quantity;
      return existing.id;
    }

    const id = db.getNextId('cartItems');
    db.cartItems.push({ id, cart_id: cartId, product_id: productId, size, quantity });
    return id;
  }

  static async updateItemQuantity(itemId: number, cartId: number, quantity: number): Promise<void> {
    const item = db.cartItems.find(ci => ci.id === itemId && ci.cart_id === cartId);
    if (item) item.quantity = quantity;
  }

  static async removeItem(itemId: number, cartId: number): Promise<void> {
    const idx = db.cartItems.findIndex(ci => ci.id === itemId && ci.cart_id === cartId);
    if (idx !== -1) db.cartItems.splice(idx, 1);
  }

  static async clearCart(cartId: number): Promise<void> {
    db.cartItems = db.cartItems.filter(ci => ci.cart_id !== cartId);
  }
}
