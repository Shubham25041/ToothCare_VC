import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="gallery" class="py-32 px-4 md:px-8 relative bg-[var(--color-navy)]">
      <div class="max-w-7xl mx-auto">
        <div class="mb-20 text-center">
          <h2 class="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-primary)] tracking-tight">
            Smile Transformations
          </h2>
        </div>

        <!-- Grid Layout -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[300px]">
          
          <!-- Large 1 -->
          <div class="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer">
            <div class="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1534644107580-3a4dbd494a95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Smile Transformation" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerpolicy="no-referrer" />
            <div class="absolute bottom-0 left-0 p-8 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span class="bg-[var(--color-electric)] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">Porcelain Veneers</span>
            </div>
          </div>

          <!-- Medium 1 -->
          <div class="md:col-span-2 md:row-span-1 relative rounded-3xl overflow-hidden group cursor-pointer">
            <div class="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Smile Transformation" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerpolicy="no-referrer" />
            <div class="absolute bottom-0 left-0 p-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span class="bg-[var(--color-electric)] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">Smile Makeover</span>
            </div>
          </div>

          <!-- Small 1 -->
          <div class="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden group cursor-pointer">
            <div class="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Smile Transformation" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerpolicy="no-referrer" />
            <div class="absolute bottom-0 left-0 p-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span class="bg-[var(--color-electric)] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">Whitening</span>
            </div>
          </div>

          <!-- Small 2 -->
          <div class="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden group cursor-pointer">
            <div class="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Smile Transformation" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerpolicy="no-referrer" />
            <div class="absolute bottom-0 left-0 p-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span class="bg-[var(--color-electric)] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">Invisalign</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class GalleryComponent {}
