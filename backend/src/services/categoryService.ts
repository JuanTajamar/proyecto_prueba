import { Category } from '../models/Category';
import { Product } from '../models/Product';
import { ApiError } from '../utils/ApiError';

export class CategoryService {
  static async getAll() {
    return Category.findAll();
  }

  static async getProductsBySlug(slug: string, page?: number, limit?: number, sort?: string) {
    const category = await Category.findBySlug(slug);
    if (!category) {
      throw ApiError.notFound('Category not found');
    }
    const result = await Product.findByCategory(category.id, page, limit, sort);
    return { category, ...result };
  }
}
