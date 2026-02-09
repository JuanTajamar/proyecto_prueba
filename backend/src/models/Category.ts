import db from '../config/database';

export interface ICategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  created_at: Date;
}

export class Category {
  static async findAll(): Promise<ICategory[]> {
    return [...db.categories].sort((a, b) => a.name.localeCompare(b.name));
  }

  static async findBySlug(slug: string): Promise<ICategory | null> {
    return db.categories.find(c => c.slug === slug) || null;
  }
}
