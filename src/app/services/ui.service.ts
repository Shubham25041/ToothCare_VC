import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UiService {
  isBookingModalOpen = signal(false);

  openBookingModal() {
    this.isBookingModalOpen.set(true);
    // Prevent background scrolling
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeBookingModal() {
    this.isBookingModalOpen.set(false);
    // Restore background scrolling
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}
