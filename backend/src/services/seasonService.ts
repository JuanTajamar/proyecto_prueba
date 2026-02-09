import { Season } from '../models/Season';
import { Product } from '../models/Product';
import { ApiError } from '../utils/ApiError';

export class SeasonService {
  static async getAll() {
    return Season.findAll();
  }

  static async getProductsBySlug(slug: string, page?: number, limit?: number, sort?: string) {
    const season = await Season.findBySlug(slug);
    if (!season) {
      throw ApiError.notFound('Season not found');
    }
    const result = await Product.findBySeason(season.id, page, limit, sort);
    return { season, ...result };
  }
}
