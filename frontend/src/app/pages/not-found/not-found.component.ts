import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-[60vh] flex items-center justify-center px-4">
      <div class="text-center">
        <h1 class="text-8xl font-black text-[#1a1a2e] mb-2">404</h1>
        <p class="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</p>
        <p class="text-gray-500 mb-8 max-w-md mx-auto">The page you're looking for doesn't exist or has been moved.</p>
        <a routerLink="/" class="inline-block bg-[#1a1a2e] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#e94560] transition-colors">
          Back to Home
        </a>
      </div>
    </div>
  `
})
export class NotFoundComponent {}
