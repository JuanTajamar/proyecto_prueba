import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CookieConsentService {
  private consentKey = 'cookie_consent';
  private consentSubject = new BehaviorSubject<boolean | null>(this.getStoredConsent());
  consent$ = this.consentSubject.asObservable();

  private getStoredConsent(): boolean | null {
    const stored = localStorage.getItem(this.consentKey);
    if (stored === null) return null;
    return stored === 'accepted';
  }

  hasConsented(): boolean | null {
    return this.consentSubject.value;
  }

  acceptCookies(): void {
    localStorage.setItem(this.consentKey, 'accepted');
    this.consentSubject.next(true);
  }

  declineCookies(): void {
    localStorage.setItem(this.consentKey, 'declined');
    this.consentSubject.next(false);
  }

  needsConsent(): boolean {
    return this.consentSubject.value === null;
  }
}
