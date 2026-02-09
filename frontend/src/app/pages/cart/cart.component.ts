import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { CartItem, Cart } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cart: Cart = { items: [], total: 0, itemCount: 0 };

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => this.cart = cart);
  }

  updateQuantity(index: number, quantity: number, item: CartItem): void {
    if (quantity < 1) return;
    this.cartService.updateQuantity(index, quantity, item.id);
  }

  removeItem(index: number, item: CartItem): void {
    this.cartService.removeItem(index, item.id);
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  get shippingCost(): number {
    return this.cart.total >= 100 ? 0 : 9.99;
  }

  get orderTotal(): number {
    return this.cart.total + this.shippingCost;
  }

  getItemPrice(item: CartItem): number {
    return item.product_price || 0;
  }

  getItemSubtotal(item: CartItem): number {
    return this.getItemPrice(item) * item.quantity;
  }
}
