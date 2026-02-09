import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { User, IUser } from '../models/User';
import { ApiError } from '../utils/ApiError';

export class AuthService {
  static async register(data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) {
    const existing = await User.findByEmail(data.email);
    if (existing) {
      throw ApiError.conflict('Email already registered');
    }

    const password_hash = await bcrypt.hash(data.password, 10);
    const userId = await User.create({
      email: data.email,
      password_hash,
      first_name: data.firstName,
      last_name: data.lastName,
    });

    const user = await User.findById(userId);
    const token = this.generateToken(userId, data.email);

    return { token, user: this.sanitizeUser(user!) };
  }

  static async login(email: string, password: string) {
    const user = await User.findByEmail(email);
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const token = this.generateToken(user.id, user.email);
    return { token, user: this.sanitizeUser(user) };
  }

  static async getProfile(userId: number) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }
    return this.sanitizeUser(user);
  }

  static async updateProfile(userId: number, data: Partial<IUser>) {
    await User.update(userId, data);
    const user = await User.findById(userId);
    return this.sanitizeUser(user!);
  }

  private static generateToken(id: number, email: string): string {
    return jwt.sign({ id, email }, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as any,
    });
  }

  private static sanitizeUser(user: IUser) {
    const { password_hash, ...safeUser } = user;
    return safeUser;
  }
}
