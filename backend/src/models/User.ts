import db from '../config/database';

export interface IUser {
  id: number;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  phone?: string;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  postal_code?: string;
  country?: string;
  created_at: Date;
  updated_at: Date;
}

export class User {
  static async findByEmail(email: string): Promise<IUser | null> {
    return db.users.find(u => u.email === email) || null;
  }

  static async findById(id: number): Promise<IUser | null> {
    return db.users.find(u => u.id === id) || null;
  }

  static async create(data: {
    email: string;
    password_hash: string;
    first_name: string;
    last_name: string;
  }): Promise<number> {
    const id = db.getNextId('users');
    db.users.push({
      id,
      email: data.email,
      password_hash: data.password_hash,
      first_name: data.first_name,
      last_name: data.last_name,
      created_at: new Date(),
      updated_at: new Date(),
    });
    return id;
  }

  static async update(id: number, data: Partial<IUser>): Promise<void> {
    const user = db.users.find(u => u.id === id);
    if (!user) return;

    const allowedFields = ['first_name', 'last_name', 'phone', 'address_line1', 'address_line2', 'city', 'postal_code', 'country'];
    for (const field of allowedFields) {
      if (data[field as keyof IUser] !== undefined) {
        (user as any)[field] = data[field as keyof IUser];
      }
    }
    user.updated_at = new Date();
  }
}
