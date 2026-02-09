import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { CartItem, Cart } from '../../core/models/cart.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {
  shippingForm!: FormGroup;
  paymentForm!: FormGroup;
  cart: Cart = { items: [], total: 0, itemCount: 0 };
  processing = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
      if (cart.items.length === 0 && !this.processing) {
        this.router.navigate(['/cart']);
      }
    });

    const user = this.authService.getCurrentUser();

    this.shippingForm = this.fb.group({
      firstName: [user?.first_name || '', Validators.required],
      lastName: [user?.last_name || '', Validators.required],
      address1: [user?.address_line1 || '', Validators.required],
      address2: [user?.address_line2 || ''],
      city: [user?.city || '', Validators.required],
      postalCode: [user?.postal_code || '', Validators.required],
      country: [user?.country || '', Validators.required]
    });

    this.paymentForm = this.fb.group({
      cardName: ['', Validators.required],
      cardNumber: ['', [Validators.required, Validators.pattern(/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/)]],
      expiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]]
    });
  }

  formatCardNumber(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    const parts = value.match(/.{1,4}/g) || [];
    input.value = parts.join(' ');
    this.paymentForm.patchValue({ cardNumber: input.value });
  }

  formatExpiry(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
    this.paymentForm.patchValue({ expiry: input.value });
  }

  get shippingCost(): number {
    return this.cart.total >= 100 ? 0 : 9.99;
  }

  get orderTotal(): number {
    return this.cart.total + this.shippingCost;
  }

  placeOrder(): void {
    if (this.shippingForm.invalid || this.paymentForm.invalid) {
      this.shippingForm.markAllAsTouched();
      this.paymentForm.markAllAsTouched();
      return;
    }

    this.processing = true;
    this.error = '';

    const cardNumber = this.paymentForm.value.cardNumber.replace(/\s/g, '');
    const cardLastFour = cardNumber.slice(-4);

    const orderData = {
      items: this.cart.items.map(item => ({
        productId: item.productId || item.product_id!,
        size: item.size,
        quantity: item.quantity
      })),
      shipping: this.shippingForm.value,
      payment: { cardLastFour }
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (res) => {
        this.cartService.clearCart();
        this.router.navigate(['/order-confirmation', res.data.orderId]);
      },
      error: (err) => {
        this.processing = false;
        this.error = err.error?.error?.message || 'Payment declined. Please try again.';
      }
    });
  }

  isFieldInvalid(form: FormGroup, field: string): boolean {
    const control = form.get(field);
    return !!(control && control.invalid && control.touched);
  }
}
