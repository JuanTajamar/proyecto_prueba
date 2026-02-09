import db from '../config/database';

export interface ISeason {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  banner_url: string | null;
  created_at: Date;
}

export class Season {
  static async findAll(): Promise<ISeason[]> {
    return [...db.seasons].sort((a, b) => a.id - b.id);
  }

  static async findBySlug(slug: string): Promise<ISeason | null> {
    return db.seasons.find(s => s.slug === slug) || null;
  }
}
