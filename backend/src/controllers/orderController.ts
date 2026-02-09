import { Request, Response } from 'express';
import { OrderService } from '../services/orderService';
import { ApiResponse } from '../utils/ApiResponse';

export class OrderController {
  static async create(req: Request, res: Response) {
    const { items, shipping, payment } = req.body;
    const result = await OrderService.createOrder({
      userId: req.user?.id,
      guestEmail: req.body.guestEmail,
      items,
      shipping,
      payment,
    });
    res.status(201).json(ApiResponse.success(result));
  }

  static async getUserOrders(req: Request, res: Response) {
    const orders = await OrderService.getUserOrders(req.user!.id);
    res.json(ApiResponse.success(orders));
  }

  static async getById(req: Request, res: Response) {
    const orderId = parseInt(req.params.id as string);
    const order = await OrderService.getOrderById(orderId, req.user?.id);
    res.json(ApiResponse.success(order));
  }
}
