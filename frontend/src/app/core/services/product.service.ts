import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, PaginatedResponse, ApiResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getAll(page: number = 1, limit: number = 12, sort?: string): Observable<PaginatedResponse<Product>> {
    let params = new HttpParams().set('page', page).set('limit', limit);
    if (sort) params = params.set('sort', sort);
    return this.http.get<PaginatedResponse<Product>>(this.apiUrl, { params });
  }

  getById(id: number): Observable<ApiResponse<Product>> {
    return this.http.get<ApiResponse<Product>>(`${this.apiUrl}/${id}`);
  }

  getFeatured(): Observable<ApiResponse<Product[]>> {
    return this.http.get<ApiResponse<Product[]>>(`${this.apiUrl}/featured`);
  }

  search(query: string, page: number = 1, limit: number = 12): Observable<PaginatedResponse<Product>> {
    const params = new HttpParams().set('q', query).set('page', page).set('limit', limit);
    return this.http.get<PaginatedResponse<Product>>(`${this.apiUrl}/search`, { params });
  }
}
