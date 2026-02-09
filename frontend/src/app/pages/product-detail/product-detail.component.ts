import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  selectedSize = '';
  quantity = 1;
  loading = true;
  addedToCart = false;
  selectedImage = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      if (id) {
        this.loadProduct(id);
      }
    });
  }

  loadProduct(id: number): void {
    this.loading = true;
    console.log('Loading product with ID:', id);
    this.productService.getById(id).subscribe({
      next: (res) => {
        console.log('Product response:', res);
        this.product = res.data;
        console.log('Product assigned:', this.product);
        console.log('Product sizes:', this.product?.sizes);
        this.selectedImage = this.product.image_url;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading product:', err);
        this.loading = false;
      }
    });
  }

  selectSize(size: string): void {
    this.selectedSize = size;
  }

  selectImage(url: string): void {
    this.selectedImage = url;
  }

  changeQuantity(delta: number): void {
    const newQty = this.quantity + delta;
    if (newQty >= 1 && newQty <= 10) {
      this.quantity = newQty;
    }
  }

  addToCart(): void {
    if (!this.product || !this.selectedSize) return;

    this.cartService.addItem(
      this.product.id,
      this.selectedSize,
      this.quantity,
      this.product.name,
      this.product.price,
      this.product.image_url
    );

    this.addedToCart = true;
    setTimeout(() => this.addedToCart = false, 3000);
  }

  getSizeStock(size: string): number {
    if (!this.product?.sizes) return 0;
    const sizeData = this.product.sizes.find(s => s.size === size);
    return sizeData ? sizeData.stock : 0;
  }

  get gallery(): string[] {
    if (!this.product) return [];
    const images = [this.product.image_url];
    if (this.product.image_gallery) {
      images.push(...this.product.image_gallery.filter(img => img !== this.product!.image_url));
    }
    return [...new Set(images)];
  }
}
