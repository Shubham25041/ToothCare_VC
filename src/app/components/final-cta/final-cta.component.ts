import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-final-cta',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-40 px-4 md:px-8 relative bg-[var(--color-navy)] overflow-hidden flex items-center justify-center">
      <!-- Glow Gradient Background -->
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-electric)]/5 to-transparent pointer-events-none z-0"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] radial-glow-bg z-0 pointer-events-none opacity-60"></div>

      <div class="max-w-4xl mx-auto relative z-10 text-center flex flex-col items-center">
        <h2 class="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-[var(--color-text-primary)] tracking-tight leading-[1.1] mb-12">
          Begin Your Smile<br/>Transformation<br/>Today
        </h2>
        
        <button (click)="uiService.openBookingModal()" class="bg-[var(--color-electric)] text-white px-10 py-5 rounded-full text-lg font-semibold transition-all duration-300 glow-electric-hover hover:bg-blue-500 hover:-translate-y-1 shadow-2xl shadow-[var(--color-electric)]/20">
          Book Smile Consultation
        </button>
      </div>
    </section>
  `
})
export class FinalCtaComponent {
  uiService = inject(UiService);
}
