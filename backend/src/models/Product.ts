import db from '../config/database';

export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  image_gallery: string[] | null;
  category_id: number;
  season_id: number;
  is_featured: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface IProductWithDetails extends IProduct {
  category_name: string;
  category_slug: string;
  season_name: string;
  season_slug: string;
}

export interface IProductSize {
  id: number;
  product_id: number;
  size: string;
  stock: number;
}

function enrichProduct(p: IProduct): IProductWithDetails {
  const cat = db.categories.find(c => c.id === p.category_id);
  const season = db.seasons.find(s => s.id === p.season_id);
  return {
    ...p,
    category_name: cat?.name || '',
    category_slug: cat?.slug || '',
    season_name: season?.name || '',
    season_slug: season?.slug || '',
  };
}

function sortProducts(products: IProductWithDetails[], sort?: string): IProductWithDetails[] {
  const sorted = [...products];
  if (sort === 'price_asc') sorted.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') sorted.sort((a, b) => b.price - a.price);
  else if (sort === 'name_asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
  else sorted.sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
  return sorted;
}

export class Product {
  static async findAll(params: {
    page?: number;
    limit?: number;
    sort?: string;
  }): Promise<{ products: IProductWithDetails[]; total: number }> {
    const page = params.page || 1;
    const limit = params.limit || 12;
    const offset = (page - 1) * limit;

    const all = db.products.map(enrichProduct);
    const sorted = sortProducts(all, params.sort);
    const products = sorted.slice(offset, offset + limit);

    return { products, total: all.length };
  }

  static async findById(id: number): Promise<IProductWithDetails | null> {
    const p = db.products.find(p => p.id === id);
    if (!p) return null;
    return enrichProduct(p);
  }

  static async findFeatured(): Promise<IProductWithDetails[]> {
    return db.products
      .filter(p => p.is_featured)
      .map(enrichProduct)
      .sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
  }

  static async search(query: string, page: number = 1, limit: number = 12): Promise<{ products: IProductWithDetails[]; total: number }> {
    const offset = (page - 1) * limit;
    const q = query.toLowerCase();

    const matched = db.products
      .filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
      .map(enrichProduct);

    return { products: matched.slice(offset, offset + limit), total: matched.length };
  }

  static async findByCategory(categoryId: number, page: number = 1, limit: number = 12, sort?: string): Promise<{ products: IProductWithDetails[]; total: number }> {
    const offset = (page - 1) * limit;
    const filtered = db.products.filter(p => p.category_id === categoryId).map(enrichProduct);
    const sorted = sortProducts(filtered, sort);

    return { products: sorted.slice(offset, offset + limit), total: filtered.length };
  }

  static async findBySeason(seasonId: number, page: number = 1, limit: number = 12, sort?: string): Promise<{ products: IProductWithDetails[]; total: number }> {
    const offset = (page - 1) * limit;
    const filtered = db.products.filter(p => p.season_id === seasonId).map(enrichProduct);
    const sorted = sortProducts(filtered, sort);

    return { products: sorted.slice(offset, offset + limit), total: filtered.length };
  }

  static async getSizes(productId: number): Promise<IProductSize[]> {
    const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'ONE SIZE'];
    return db.productSizes
      .filter(s => s.product_id === productId)
      .sort((a, b) => sizeOrder.indexOf(a.size) - sizeOrder.indexOf(b.size));
  }
}
