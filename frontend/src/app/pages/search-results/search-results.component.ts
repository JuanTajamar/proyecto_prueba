import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent, SearchBarComponent],
  templateUrl: './search-results.component.html'
})
export class SearchResultsComponent implements OnInit {
  products: Product[] = [];
  query = '';
  loading = true;
  totalItems = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.query = params.get('q') || '';
      if (this.query) {
        this.search();
      }
    });
  }

  search(): void {
    this.loading = true;
    this.productService.search(this.query).subscribe({
      next: (res) => {
        this.products = res.data;
        this.totalItems = res.meta.totalItems;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  onSearch(query: string): void {
    this.router.navigate(['/search'], { queryParams: { q: query } });
  }
}
