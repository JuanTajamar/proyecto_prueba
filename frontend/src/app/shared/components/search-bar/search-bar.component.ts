import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (ngSubmit)="onSearch()" class="relative w-full max-w-xl mx-auto">
      <input type="text" [(ngModel)]="query" name="search" placeholder="Search for products..."
             class="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full text-base focus:outline-none focus:border-[#e94560] focus:ring-2 focus:ring-[#e94560]/20 transition">
      <svg class="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
      <button type="submit" class="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1a1a2e] text-white px-5 py-1.5 rounded-full text-sm font-medium hover:bg-[#e94560] transition">Search</button>
    </form>
  `
})
export class SearchBarComponent {
  query = '';
  @Output() search = new EventEmitter<string>();

  onSearch(): void {
    if (this.query.trim()) {
      this.search.emit(this.query.trim());
    }
  }
}
