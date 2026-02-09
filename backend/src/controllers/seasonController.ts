import { Request, Response } from 'express';
import { SeasonService } from '../services/seasonService';
import { ApiResponse } from '../utils/ApiResponse';

export class SeasonController {
  static async getAll(req: Request, res: Response) {
    const seasons = await SeasonService.getAll();
    res.json(ApiResponse.success(seasons));
  }

  static async getProducts(req: Request, res: Response) {
    const slug = req.params.slug as string;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const sort = req.query.sort as string;
    const result = await SeasonService.getProductsBySlug(slug, page, limit, sort);
    res.json(ApiResponse.paginated(result.products, page, limit, result.total));
  }
}
