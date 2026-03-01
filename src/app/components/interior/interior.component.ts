import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-interior',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-32 px-4 md:px-8 relative bg-[var(--color-navy-light)]">
      <div class="max-w-7xl mx-auto">
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-end">
          <div>
            <h2 class="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-primary)] tracking-tight leading-[1.1]">
              Designed for Comfort.<br/>Built for Precision.
            </h2>
          </div>
          <div class="lg:text-right">
            <p class="text-lg text-[var(--color-text-secondary)] font-light leading-relaxed max-w-md ml-auto">
              Step into an environment where clinical excellence meets architectural elegance. Every detail of our studio is crafted to provide a serene, premium experience.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Image 1 -->
          <div class="relative h-[400px] rounded-3xl overflow-hidden group">
            <div class="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Clinic Interior" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerpolicy="no-referrer" />
          </div>
          
          <!-- Image 2 -->
          <div class="relative h-[400px] rounded-3xl overflow-hidden group md:translate-y-12">
            <div class="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Clinic Interior" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerpolicy="no-referrer" />
          </div>

          <!-- Image 3 -->
          <div class="relative h-[400px] rounded-3xl overflow-hidden group">
            <div class="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Clinic Interior" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerpolicy="no-referrer" />
          </div>
        </div>

      </div>
    </section>
  `
})
export class InteriorComponent {}
