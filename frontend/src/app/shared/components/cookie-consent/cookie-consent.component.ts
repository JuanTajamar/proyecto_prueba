import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CookieConsentService } from '../../../core/services/cookie-consent.service';

@Component({
  selector: 'app-cookie-consent',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cookie-consent.component.html'
})
export class CookieConsentComponent {
  constructor(public cookieService: CookieConsentService) {}

  accept(): void {
    this.cookieService.acceptCookies();
  }

  decline(): void {
    this.cookieService.declineCookies();
  }
}
