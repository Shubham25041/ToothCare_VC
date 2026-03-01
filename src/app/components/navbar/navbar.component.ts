import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <nav
      [class]="'fixed top-0 left-0 w-full z-50 transition-all duration-300 ' + (isScrolled() ? 'bg-[var(--color-navy)]/90 backdrop-blur-md py-4 shadow-lg shadow-black/50' : 'bg-transparent py-6')"
    >
      <div class="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <!-- Logo -->
        <div class="flex flex-col cursor-pointer group">
          <div class="text-2xl font-display font-bold tracking-tight">
            <span class="text-[var(--color-text-primary)]">Tooth</span><span class="text-[var(--color-electric)]">Care</span>
          </div>
          <span class="text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mt-0.5 group-hover:text-[var(--color-text-primary)] transition-colors">Studio</span>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <a href="#smile-design" class="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Smile Design</a>
          <a href="#treatments" class="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Treatments</a>
          <a href="#gallery" class="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Gallery</a>
          <a href="#about" class="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">About</a>
          <a href="#locations" class="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Locations</a>
        </div>

        <!-- CTA Button -->
        <div class="hidden md:block">
          <button (click)="uiService.openBookingModal()" class="bg-[var(--color-electric)] text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 glow-electric-hover hover:bg-blue-500">
            Book Smile Consultation
          </button>
        </div>

        <!-- Mobile Menu Button -->
        <button class="md:hidden text-[var(--color-text-primary)]">
          <mat-icon>menu</mat-icon>
        </button>
      </div>
    </nav>
  `,
  host: {
    '(window:scroll)': 'onWindowScroll()'
  }
})
export class NavbarComponent {
  isScrolled = signal(false);
  uiService = inject(UiService);

  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }
}
