import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { CategoryService } from '../../core/services/category.service';
import { SeasonService } from '../../core/services/season.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ProductCardComponent],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  collectionType = '';
  collectionSlug = '';
  collectionName = '';
  currentPage = 1;
  totalPages = 1;
  totalItems = 0;
  sort = '';
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private categoryService: CategoryService,
    private seasonService: SeasonService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.collectionSlug = params.get('slug') || '';
      this.currentPage = 1;

      const url = this.route.snapshot.url.map(s => s.path).join('/');
      this.collectionType = url.includes('category') ? 'category' : 'season';

      console.log('ProductList initialized:', { collectionType: this.collectionType, slug: this.collectionSlug });
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.loading = true;
    console.log('Loading products:', { type: this.collectionType, slug: this.collectionSlug, page: this.currentPage, sort: this.sort });

    if (this.collectionType === 'category') {
      this.categoryService.getProducts(this.collectionSlug, this.currentPage, 12, this.sort).subscribe({
        next: (res) => {
          console.log('Category products loaded:', res);
          this.products = res.data;
          this.totalPages = res.meta.totalPages;
          this.totalItems = res.meta.totalItems;
          this.collectionName = this.collectionSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading category products:', err);
          this.loading = false;
        }
      });
    } else {
      this.seasonService.getProducts(this.collectionSlug, this.currentPage, 12, this.sort).subscribe({
        next: (res) => {
          console.log('Season products loaded:', res);
          this.products = res.data;
          this.totalPages = res.meta.totalPages;
          this.totalItems = res.meta.totalItems;
          this.collectionName = this.collectionSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading season products:', err);
          this.loading = false;
        }
      });
    }
  }

  onSortChange(): void {
    this.currentPage = 1;
    this.loadProducts();
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}
