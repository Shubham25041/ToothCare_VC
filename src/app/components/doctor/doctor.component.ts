import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-doctor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 px-4 md:px-8 relative bg-[var(--color-navy-light)]">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <!-- Left: Content -->
          <div class="flex flex-col space-y-12 order-2 lg:order-1">
            <div>
              <h2 class="font-display text-sm uppercase tracking-widest text-[var(--color-text-secondary)] mb-4">
                Meet The Specialist Behind Your Smile
              </h2>
              <div class="flex items-center space-x-6">
                <div class="w-1 h-16 bg-[var(--color-electric)] glow-electric"></div>
                <h3 class="font-display text-5xl md:text-6xl font-bold text-[var(--color-text-primary)] tracking-tight">
                  Dr. Sarah<br/>Jenkins
                </h3>
              </div>
            </div>

            <p class="text-lg text-[var(--color-text-secondary)] font-light leading-relaxed max-w-lg">
              A visionary in cosmetic dentistry, Dr. Jenkins combines artistic precision with advanced digital technology to craft smiles that are as healthy as they are beautiful.
            </p>

            <div class="grid grid-cols-2 gap-8 pt-6 border-t border-white/10">
              @for (cred of credentials; track cred) {
                <div class="flex flex-col space-y-2">
                  <span class="text-sm font-medium text-[var(--color-text-primary)]">{{ cred }}</span>
                  <div class="w-8 h-[1px] bg-[var(--color-electric)]/50"></div>
                </div>
              }
            </div>

            <div class="pt-8">
              <button (click)="uiService.openBookingModal()" class="bg-transparent border border-[var(--color-electric)] text-[var(--color-electric)] px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:bg-[var(--color-electric)] hover:text-white glow-electric-hover">
                Book Consultation With Dr. Jenkins
              </button>
            </div>
          </div>

          <!-- Right: Image -->
          <div class="relative h-[600px] md:h-[800px] rounded-[2.5rem] overflow-hidden shadow-2xl order-1 lg:order-2 group">
            <div class="absolute inset-0 bg-gradient-to-t from-[var(--color-navy)]/80 via-transparent to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Dr. Sarah Jenkins" 
              class="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              referrerpolicy="no-referrer"
            />
          </div>

        </div>
      </div>
    </section>
  `
})
export class DoctorComponent {
  uiService = inject(UiService);
  
  credentials = [
    '12+ Years Experience',
    '5,000+ Smile Transformations',
    'International Training',
    'Aesthetic Associations Member'
  ];
}
