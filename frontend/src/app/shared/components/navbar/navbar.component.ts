import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { CategoryService } from '../../../core/services/category.service';
import { SeasonService } from '../../../core/services/season.service';
import { User } from '../../../core/models/user.model';
import { Category } from '../../../core/models/category.model';
import { Season } from '../../../core/models/season.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;
  cartItemCount = 0;
  categories: Category[] = [];
  seasons: Season[] = [];
  searchQuery = '';
  mobileMenuOpen = false;
  shopDropdownOpen = false;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private categoryService: CategoryService,
    private seasonService: SeasonService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => this.currentUser = user);
    this.cartService.cart$.subscribe(cart => this.cartItemCount = cart.itemCount);
    this.categoryService.getAll().subscribe(res => this.categories = res.data);
    this.seasonService.getAll().subscribe(res => this.seasons = res.data);
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery.trim() } });
      this.searchQuery = '';
      this.mobileMenuOpen = false;
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  toggleShopDropdown(): void {
    this.shopDropdownOpen = !this.shopDropdownOpen;
  }
}
