import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { CartItem, Cart } from '../models/cart.model';
import { ApiResponse } from '../models/product.model';
import { ProductService } from './product.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private apiUrl = `${environment.apiUrl}/cart`;
  private cartSubject = new BehaviorSubject<Cart>({ items: [], total: 0, itemCount: 0 });
  cart$ = this.cartSubject.asObservable();

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private productService: ProductService
  ) {
    this.loadCart();
  }

  private loadCart(): void {
    if (this.authService.isLoggedIn()) {
      this.http.get<ApiResponse<Cart>>(`${this.apiUrl}`).subscribe({
        next: (res) => this.cartSubject.next(res.data),
        error: () => this.loadGuestCart()
      });
    } else {
      this.loadGuestCart();
    }
  }

  private loadGuestCart(): void {
    const stored = localStorage.getItem('guest_cart');
    if (stored) {
      const items: CartItem[] = JSON.parse(stored);
      const total = items.reduce((sum, item) => sum + (item.product_price || 0) * item.quantity, 0);
      this.cartSubject.next({ items, total, itemCount: items.reduce((s, i) => s + i.quantity, 0) });
    }
  }

  private saveGuestCart(items: CartItem[]): void {
    localStorage.setItem('guest_cart', JSON.stringify(items));
    const total = items.reduce((sum, item) => sum + (item.product_price || 0) * item.quantity, 0);
    this.cartSubject.next({ items, total, itemCount: items.reduce((s, i) => s + i.quantity, 0) });
  }

  addItem(productId: number, size: string, quantity: number, productName: string, productPrice: number, productImage: string): void {
    if (this.authService.isLoggedIn()) {
      this.http.post<ApiResponse<Cart>>(`${this.apiUrl}/items`, { productId, size, quantity }).subscribe({
        next: (res) => this.cartSubject.next(res.data)
      });
    } else {
      const cart = this.cartSubject.value;
      const existingIndex = cart.items.findIndex(i => i.productId === productId && i.size === size);
      const items = [...cart.items];

      if (existingIndex >= 0) {
        items[existingIndex] = { ...items[existingIndex], quantity: items[existingIndex].quantity + quantity };
      } else {
        items.push({
          productId,
          size,
          quantity,
          product_name: productName,
          product_price: productPrice,
          product_image: productImage
        });
      }
      this.saveGuestCart(items);
    }
  }

  updateQuantity(index: number, quantity: number, itemId?: number): void {
    if (this.authService.isLoggedIn() && itemId) {
      this.http.put<ApiResponse<Cart>>(`${this.apiUrl}/items/${itemId}`, { quantity }).subscribe({
        next: (res) => this.cartSubject.next(res.data)
      });
    } else {
      const items = [...this.cartSubject.value.items];
      if (items[index]) {
        items[index] = { ...items[index], quantity };
        this.saveGuestCart(items);
      }
    }
  }

  removeItem(index: number, itemId?: number): void {
    if (this.authService.isLoggedIn() && itemId) {
      this.http.delete<ApiResponse<Cart>>(`${this.apiUrl}/items/${itemId}`).subscribe({
        next: (res) => this.cartSubject.next(res.data)
      });
    } else {
      const items = [...this.cartSubject.value.items];
      items.splice(index, 1);
      this.saveGuestCart(items);
    }
  }

  clearCart(): void {
    if (this.authService.isLoggedIn()) {
      this.http.delete<ApiResponse<any>>(`${this.apiUrl}`).subscribe({
        next: () => this.cartSubject.next({ items: [], total: 0, itemCount: 0 })
      });
    } else {
      localStorage.removeItem('guest_cart');
      this.cartSubject.next({ items: [], total: 0, itemCount: 0 });
    }
  }

  mergeGuestCart(): void {
    const stored = localStorage.getItem('guest_cart');
    if (!stored) return;

    const guestItems: CartItem[] = JSON.parse(stored);
    if (guestItems.length === 0) return;

    const mergeItems = guestItems.map(item => ({
      productId: item.productId,
      size: item.size,
      quantity: item.quantity
    }));

    this.http.post<ApiResponse<Cart>>(`${this.apiUrl}/merge`, { items: mergeItems }).subscribe({
      next: (res) => {
        localStorage.removeItem('guest_cart');
        this.cartSubject.next(res.data);
      }
    });
  }

  getCartItems(): CartItem[] {
    return this.cartSubject.value.items;
  }

  getCartTotal(): number {
    return this.cartSubject.value.total;
  }

  refreshCart(): void {
    this.loadCart();
  }
}
