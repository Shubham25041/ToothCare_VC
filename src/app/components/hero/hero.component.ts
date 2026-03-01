import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative pt-32 pb-20 px-4 md:px-8 min-h-screen flex items-center justify-center overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute inset-0 bg-grain pointer-events-none z-0"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] radial-glow-bg z-0 pointer-events-none opacity-50"></div>

      <div class="max-w-7xl mx-auto w-full relative z-10">
        <div class="bg-[var(--color-navy-light)]/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-8 md:p-16 lg:p-20 shadow-2xl overflow-hidden relative">
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <!-- Left Side: Typography -->
            <div class="flex flex-col space-y-8">
              <h1 class="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-tight text-[var(--color-text-primary)]">
                <span class="block font-light">Redesign</span>
                <span class="block font-bold">Your Smile</span>
                <span class="block font-light">With Digital</span>
                <span class="block font-medium text-[var(--color-electric)] text-glow">Precision</span>
              </h1>
              
              <p class="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-md font-light leading-relaxed">
                Advanced cosmetic dentistry powered by cutting-edge technology, crafted for confidence.
              </p>
              
              <div class="flex flex-col sm:flex-row gap-4 pt-4">
                <button (click)="uiService.openBookingModal()" class="bg-[var(--color-electric)] text-white px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 glow-electric-hover hover:bg-blue-500 hover:-translate-y-1">
                  Book Smile Consultation
                </button>
                <button class="border border-[var(--color-electric)] text-[var(--color-electric)] px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-[var(--color-electric)]/10">
                  Explore Treatments
                </button>
              </div>
            </div>

            <!-- Right Side: Image -->
            <div class="relative h-[400px] md:h-[600px] w-full rounded-3xl overflow-hidden group">
              <div class="absolute inset-0 bg-gradient-to-t from-[var(--color-navy)]/80 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Smiling woman" 
                class="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerpolicy="no-referrer"
              />
              <!-- Floating Element -->
              <div class="absolute top-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl z-20 shadow-xl animate-bounce" style="animation-duration: 3s;">
                <div class="w-12 h-12 flex items-center justify-center text-[var(--color-electric)]">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stat Strip -->
        <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-white/10 border border-white/5 bg-[var(--color-navy-light)]/30 backdrop-blur-sm rounded-2xl p-6">
          <div class="flex flex-col items-center justify-center py-4 md:py-0">
            <span class="text-3xl font-display font-bold text-[var(--color-text-primary)]">10,000+</span>
            <span class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mt-2">Smiles Transformed</span>
          </div>
          <div class="flex flex-col items-center justify-center py-4 md:py-0">
            <span class="text-3xl font-display font-bold text-[var(--color-text-primary)]">12+</span>
            <span class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mt-2">Years Experience</span>
          </div>
          <div class="flex flex-col items-center justify-center py-4 md:py-0">
            <span class="text-xl font-display font-medium text-[var(--color-text-primary)] text-center">Mumbai &<br/>Bangalore</span>
            <span class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mt-2">Premium Clinics</span>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {
  uiService = inject(UiService);
}
