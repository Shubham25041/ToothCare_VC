import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-32 px-4 md:px-8 relative bg-[var(--color-navy-light)] overflow-hidden">
      <!-- Oversized Quotation Mark -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 select-none opacity-[0.03]">
        <span class="font-display font-bold text-[40vw] text-[var(--color-electric)] leading-none">"</span>
      </div>

      <div class="max-w-4xl mx-auto relative z-10 text-center">
        <h2 class="font-display text-sm uppercase tracking-widest text-[var(--color-text-secondary)] mb-16">
          Patient Experiences
        </h2>

        <div class="relative h-[300px] flex items-center justify-center">
          @for (testimonial of testimonials; track testimonial.id; let i = $index) {
            <div 
              class="absolute w-full transition-all duration-700 ease-in-out"
              [class.opacity-100]="currentIndex() === i"
              [class.opacity-0]="currentIndex() !== i"
              [class.translate-x-0]="currentIndex() === i"
              [class.translate-x-8]="currentIndex() < i"
              [class.-translate-x-8]="currentIndex() > i"
              [class.pointer-events-none]="currentIndex() !== i"
            >
              <p class="font-display text-2xl md:text-4xl lg:text-5xl font-light text-[var(--color-text-primary)] leading-tight mb-10">
                "{{ testimonial.quote }}"
              </p>
              <div class="flex flex-col items-center">
                <span class="text-lg font-medium text-[var(--color-text-primary)]">{{ testimonial.name }}</span>
                <span class="text-sm text-[var(--color-electric)] mt-1">{{ testimonial.treatment }}</span>
              </div>
            </div>
          }
        </div>

        <!-- Controls -->
        <div class="flex items-center justify-center space-x-4 mt-12">
          @for (testimonial of testimonials; track testimonial.id; let i = $index) {
            <button 
              (click)="setIndex(i)"
              [attr.aria-label]="'View testimonial ' + (i + 1)"
              class="w-12 h-1 rounded-full transition-all duration-300"
              [class.bg-[var(--color-electric)]]="currentIndex() === i"
              [class.bg-white/20]="currentIndex() !== i"
              [class.glow-electric]="currentIndex() === i"
            ></button>
          }
        </div>

        <div class="mt-20">
          <button (click)="uiService.openBookingModal()" class="bg-transparent border border-[var(--color-text-secondary)]/30 text-[var(--color-text-primary)] px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:border-[var(--color-electric)] hover:text-[var(--color-electric)] glow-electric-hover">
            Book Smile Consultation
          </button>
        </div>
      </div>
    </section>
  `
})
export class TestimonialsComponent {
  currentIndex = signal(0);
  uiService = inject(UiService);
  
  testimonials = [
    { id: 1, quote: "The level of precision and care is unmatched. They didn't just fix my teeth; they designed a smile that perfectly fits my face.", name: "Elena R.", treatment: "Smile Makeover" },
    { id: 2, quote: "From the 3D scanning to the final result, the entire process felt incredibly advanced and premium. I finally have the confidence I always wanted.", name: "Marcus T.", treatment: "Porcelain Veneers" },
    { id: 3, quote: "An absolute masterclass in cosmetic dentistry. The studio environment is luxurious, and the results are simply breathtaking.", name: "Sophia L.", treatment: "Digital Smile Design" }
  ];

  setIndex(index: number) {
    this.currentIndex.set(index);
  }
}
