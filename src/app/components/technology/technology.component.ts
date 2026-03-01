import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-technology',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 px-4 md:px-8 relative overflow-hidden bg-[var(--color-navy)]">
      <!-- Faint Background Text -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 select-none">
        <span class="font-display font-bold text-[15vw] text-white/[0.02] tracking-tighter leading-none">DIGITAL</span>
      </div>

      <div class="max-w-7xl mx-auto relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <!-- Left: Image -->
          <div class="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/50 group">
            <div class="absolute inset-0 bg-[var(--color-electric)]/10 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-700"></div>
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Advanced Dental Technology" 
              class="w-full h-[500px] md:h-[700px] object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              referrerpolicy="no-referrer"
            />
          </div>

          <!-- Right: Content -->
          <div class="flex flex-col space-y-10">
            <h2 class="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-primary)] tracking-tight leading-[1.1]">
              Powered by<br/>Advanced Digital<br/>Dentistry
            </h2>

            <div class="space-y-6 pl-6 border-l border-[var(--color-electric)]/30 relative">
              <!-- Active Line Indicator -->
              <div class="absolute top-0 left-[-1px] w-[2px] h-1/3 bg-[var(--color-electric)] glow-electric"></div>

              @for (item of techList; track item) {
                <div class="flex items-center space-x-4 group">
                  <div class="w-1.5 h-1.5 rounded-full bg-[var(--color-text-secondary)] group-hover:bg-[var(--color-electric)] transition-colors duration-300"></div>
                  <span class="text-lg font-light text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors duration-300">
                    {{ item }}
                  </span>
                </div>
              }
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class TechnologyComponent {
  techList = [
    '3D Intraoral Scanning',
    'Digital Smile Simulation',
    'CAD/CAM Precision Systems',
    'Minimally Invasive Techniques',
    'High-Resolution Imaging'
  ];
}
