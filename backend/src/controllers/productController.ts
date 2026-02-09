import { Request, Response } from 'express';
import { ProductService } from '../services/productService';
import { ApiResponse } from '../utils/ApiResponse';

export class ProductController {
  static async getAll(req: Request, res: Response) {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const sort = req.query.sort as string;
    const { products, total } = await ProductService.getAll({ page, limit, sort });
    res.json(ApiResponse.paginated(products, page, limit, total));
  }

  static async getById(req: Request, res: Response) {
    const id = parseInt(req.params.id as string);
    const product = await ProductService.getById(id);
    res.json(ApiResponse.success(product));
  }

  static async getFeatured(req: Request, res: Response) {
    const products = await ProductService.getFeatured();
    res.json(ApiResponse.success(products));
  }

  static async search(req: Request, res: Response) {
    const query = req.query.q as string;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const { products, total } = await ProductService.search(query, page, limit);
    res.json(ApiResponse.paginated(products, page, limit, total));
  }
}
