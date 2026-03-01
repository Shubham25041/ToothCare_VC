import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-treatments',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="treatments" class="py-24 px-4 md:px-8 relative">
      <div class="max-w-7xl mx-auto">
        <div class="bg-[var(--color-navy-light)] rounded-[3rem] p-8 md:p-16 lg:p-24 border border-white/5">
          
          <div class="mb-16 md:mb-24">
            <h2 class="font-display text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] tracking-tight">
              Signature Cosmetic<br/>Treatments
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            @for (treatment of treatments; track treatment.id) {
              <div class="group relative bg-[var(--color-navy)] p-8 rounded-3xl border border-white/5 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--color-electric)]/30 overflow-hidden cursor-pointer">
                <!-- Hover Glow -->
                <div class="absolute inset-0 bg-gradient-to-br from-[var(--color-electric)]/0 to-[var(--color-electric)]/0 group-hover:from-[var(--color-electric)]/5 group-hover:to-transparent transition-all duration-500"></div>
                
                <!-- Bottom Edge Glow -->
                <div class="absolute bottom-0 left-0 w-full h-1 bg-transparent group-hover:bg-[var(--color-electric)] transition-colors duration-500 glow-electric"></div>

                <div class="relative z-10">
                  <span class="font-mono text-sm text-[var(--color-text-secondary)] opacity-50 block mb-8">0{{ treatment.id }}</span>
                  <h3 class="font-display text-2xl font-semibold text-[var(--color-text-primary)] mb-4">{{ treatment.title }}</h3>
                  <p class="text-[var(--color-text-secondary)] font-light text-sm leading-relaxed mb-8">
                    {{ treatment.desc }}
                  </p>
                  <div class="w-12 h-[1px] bg-[var(--color-electric)] group-hover:w-24 transition-all duration-500"></div>
                </div>
              </div>
            }
          </div>

          <div class="mt-20 flex justify-center">
            <button (click)="uiService.openBookingModal()" class="bg-transparent border border-[var(--color-text-secondary)]/30 text-[var(--color-text-primary)] px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:border-[var(--color-electric)] hover:text-[var(--color-electric)] glow-electric-hover">
              Schedule Your Smile Consultation
            </button>
          </div>

        </div>
      </div>
    </section>
  `
})
export class TreatmentsComponent {
  uiService = inject(UiService);
  
  treatments = [
    { id: 1, title: 'Smile Makeover', desc: 'A comprehensive approach to completely transform your smile using a combination of advanced procedures.' },
    { id: 2, title: 'Porcelain Veneers', desc: 'Ultra-thin, custom-made ceramic shells designed to cover the front surface of teeth for a flawless look.' },
    { id: 3, title: 'Teeth Whitening', desc: 'Professional, high-grade whitening treatments that safely lift stains and brighten your smile by several shades.' },
    { id: 4, title: 'Invisalign', desc: 'Clear, virtually invisible aligners that gently and precisely shift your teeth into their optimal position.' },
    { id: 5, title: 'Digital Smile Design', desc: 'Advanced 3D modeling that allows you to preview and co-design your final smile before treatment begins.' },
    { id: 6, title: 'Dental Implants', desc: 'Permanent, natural-looking replacements for missing teeth, engineered for both aesthetics and function.' }
  ];
}
