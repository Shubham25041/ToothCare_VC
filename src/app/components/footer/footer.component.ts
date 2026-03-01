import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="py-12 px-4 md:px-8 bg-[var(--color-navy-light)] border-t border-white/5">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        <!-- Logo -->
        <div class="flex flex-col cursor-pointer group">
          <div class="text-xl font-display font-bold tracking-tight">
            <span class="text-[var(--color-text-primary)]">Tooth</span><span class="text-[var(--color-electric)]">Care</span>
          </div>
          <span class="text-[9px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mt-0.5 group-hover:text-[var(--color-text-primary)] transition-colors">Studio</span>
        </div>

        <!-- Links -->
        <div class="flex space-x-8">
          <a href="#treatments" class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] hover:text-[var(--color-electric)] transition-colors">Treatments</a>
          <a href="#gallery" class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] hover:text-[var(--color-electric)] transition-colors">Gallery</a>
          <a href="#locations" class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] hover:text-[var(--color-electric)] transition-colors">Locations</a>
        </div>

        <!-- Copyright -->
        <div class="text-xs text-[var(--color-text-secondary)]/50">
          &copy; {{ currentYear }} ToothCare Studio. All rights reserved.
        </div>

      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
