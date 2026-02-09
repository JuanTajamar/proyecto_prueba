import { Product } from '../models/Product';
import { ApiError } from '../utils/ApiError';

export class ProductService {
  static async getAll(params: { page?: number; limit?: number; sort?: string }) {
    return Product.findAll(params);
  }

  static async getById(id: number) {
    const product = await Product.findById(id);
    if (!product) {
      throw ApiError.notFound('Product not found');
    }
    const sizes = await Product.getSizes(id);
    return { ...product, sizes };
  }

  static async getFeatured() {
    return Product.findFeatured();
  }

  static async search(query: string, page?: number, limit?: number) {
    if (!query || query.trim().length === 0) {
      throw ApiError.badRequest('Search query is required');
    }
    return Product.search(query.trim(), page, limit);
  }
}
