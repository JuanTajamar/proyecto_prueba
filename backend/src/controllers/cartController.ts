import { Request, Response } from 'express';
import { CartService } from '../services/cartService';
import { ApiResponse } from '../utils/ApiResponse';

export class CartController {
  static async getCart(req: Request, res: Response) {
    const cart = await CartService.getCart(req.user!.id);
    res.json(ApiResponse.success(cart));
  }

  static async addItem(req: Request, res: Response) {
    const { productId, size, quantity } = req.body;
    const cart = await CartService.addItem(req.user!.id, productId, size, quantity || 1);
    res.status(201).json(ApiResponse.success(cart));
  }

  static async updateItem(req: Request, res: Response) {
    const itemId = parseInt(req.params.id as string);
    const { quantity } = req.body;
    const cart = await CartService.updateItem(req.user!.id, itemId, quantity);
    res.json(ApiResponse.success(cart));
  }

  static async removeItem(req: Request, res: Response) {
    const itemId = parseInt(req.params.id as string);
    const cart = await CartService.removeItem(req.user!.id, itemId);
    res.json(ApiResponse.success(cart));
  }

  static async clearCart(req: Request, res: Response) {
    await CartService.clearCart(req.user!.id);
    res.json(ApiResponse.success({ message: 'Cart cleared' }));
  }

  static async mergeCart(req: Request, res: Response) {
    const { items } = req.body;
    const cart = await CartService.mergeCart(req.user!.id, items);
    res.json(ApiResponse.success(cart));
  }
}
