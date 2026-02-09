import { Request, Response } from 'express';
import { CategoryService } from '../services/categoryService';
import { ApiResponse } from '../utils/ApiResponse';

export class CategoryController {
  static async getAll(req: Request, res: Response) {
    const categories = await CategoryService.getAll();
    res.json(ApiResponse.success(categories));
  }

  static async getProducts(req: Request, res: Response) {
    const slug = req.params.slug as string;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const sort = req.query.sort as string;
    const result = await CategoryService.getProductsBySlug(slug, page, limit, sort);
    res.json(ApiResponse.paginated(result.products, page, limit, result.total));
  }
}
