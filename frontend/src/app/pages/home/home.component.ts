import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { SeasonService } from '../../core/services/season.service';
import { Product } from '../../core/models/product.model';
import { Category } from '../../core/models/category.model';
import { Season } from '../../core/models/season.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  categories: Category[] = [];
  seasons: Season[] = [];
  loading = true;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private seasonService: SeasonService
  ) {}

  ngOnInit(): void {
    this.productService.getFeatured().subscribe({
      next: (res) => {
        console.log('Featured products response:', res);
        this.featuredProducts = res.data;
        console.log('Featured products array:', this.featuredProducts);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading featured products:', err);
        this.loading = false;
      }
    });

    this.categoryService.getAll().subscribe({
      next: (res) => {
        console.log('Categories response:', res);
        this.categories = res.data;
      },
      error: (err) => console.error('Error loading categories:', err)
    });

    this.seasonService.getAll().subscribe({
      next: (res) => {
        console.log('Seasons response:', res);
        this.seasons = res.data;
      },
      error: (err) => console.error('Error loading seasons:', err)
    });
  }

  getSeasonGradient(slug: string): string {
    const gradients: Record<string, string> = {
      'winter': 'from-blue-900 to-slate-800',
      'spring': 'from-emerald-700 to-teal-600',
      'summer': 'from-orange-500 to-amber-500',
      'fall': 'from-amber-700 to-orange-800'
    };
    return gradients[slug] || 'from-gray-700 to-gray-600';
  }

  getSeasonIcon(slug: string): string {
    const icons: Record<string, string> = {
      'winter': '&#10052;',
      'spring': '&#127800;',
      'summer': '&#9728;',
      'fall': '&#127810;'
    };
    return icons[slug] || '';
  }
}
