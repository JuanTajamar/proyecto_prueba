import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { ApiResponse } from '../utils/ApiResponse';

export class AuthController {
  static async register(req: Request, res: Response) {
    const { email, password, firstName, lastName } = req.body;
    const result = await AuthService.register({ email, password, firstName, lastName });
    res.status(201).json(ApiResponse.success(result));
  }

  static async login(req: Request, res: Response) {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password);
    res.json(ApiResponse.success(result));
  }

  static async getMe(req: Request, res: Response) {
    const user = await AuthService.getProfile(req.user!.id);
    res.json(ApiResponse.success(user));
  }

  static async updateMe(req: Request, res: Response) {
    const user = await AuthService.updateProfile(req.user!.id, req.body);
    res.json(ApiResponse.success(user));
  }
}
