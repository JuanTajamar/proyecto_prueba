import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Category } from '../models/category.model';
import { Product, PaginatedResponse, ApiResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private apiUrl = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<Category[]>> {
    return this.http.get<ApiResponse<Category[]>>(this.apiUrl);
  }

  getProducts(slug: string, page: number = 1, limit: number = 12, sort?: string): Observable<PaginatedResponse<Product>> {
    let params = new HttpParams().set('page', page).set('limit', limit);
    if (sort) params = params.set('sort', sort);
    return this.http.get<PaginatedResponse<Product>>(`${this.apiUrl}/${slug}/products`, { params });
  }
}
