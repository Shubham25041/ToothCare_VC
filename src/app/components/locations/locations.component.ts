import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { BookingService } from '../../services/booking.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  template: `
    <section id="locations" class="py-32 px-4 md:px-8 relative bg-[var(--color-navy)]">
      <div class="max-w-7xl mx-auto">
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <!-- Left: Locations -->
          <div class="flex flex-col space-y-16">
            <div>
              <h2 class="font-display text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] tracking-tight mb-12">
                Our Studios
              </h2>
            </div>

            <div class="space-y-12">
              <!-- Location 1 -->
              <div class="group">
                <div class="flex items-center space-x-4 mb-4">
                  <div class="w-1.5 h-1.5 rounded-full bg-[var(--color-electric)] glow-electric"></div>
                  <h3 class="font-display text-2xl font-semibold text-[var(--color-text-primary)]">Mumbai Clinic</h3>
                </div>
                <div class="pl-6 border-l border-white/10 space-y-2">
                  <p class="text-[var(--color-text-secondary)] font-light">Level 4, The Capital, Bandra Kurla Complex</p>
                  <p class="text-[var(--color-text-secondary)] font-light">Mumbai, Maharashtra 400051</p>
                  <p class="text-[var(--color-electric)] font-medium pt-2">+91 98765 43210</p>
                </div>
              </div>

              <!-- Location 2 -->
              <div class="group">
                <div class="flex items-center space-x-4 mb-4">
                  <div class="w-1.5 h-1.5 rounded-full bg-[var(--color-electric)] glow-electric"></div>
                  <h3 class="font-display text-2xl font-semibold text-[var(--color-text-primary)]">Bangalore Clinic</h3>
                </div>
                <div class="pl-6 border-l border-white/10 space-y-2">
                  <p class="text-[var(--color-text-secondary)] font-light">UB City, Vittal Mallya Road</p>
                  <p class="text-[var(--color-text-secondary)] font-light">Bengaluru, Karnataka 560001</p>
                  <p class="text-[var(--color-electric)] font-medium pt-2">+91 98765 43211</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Contact Form -->
          <div class="bg-[var(--color-navy-light)] p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
            <div class="absolute top-0 right-0 w-64 h-64 bg-[var(--color-electric)]/5 blur-[100px] rounded-full pointer-events-none"></div>
            
            @if (status() === 'success') {
              <div class="flex flex-col items-center justify-center text-center py-12 space-y-6 relative z-10 h-full">
                <div class="w-20 h-20 rounded-full bg-[var(--color-electric)]/20 flex items-center justify-center text-[var(--color-electric)] glow-electric">
                  <mat-icon class="scale-150">check_circle</mat-icon>
                </div>
                <div>
                  <h3 class="font-display text-3xl font-bold text-[var(--color-text-primary)] mb-2">Booking Confirmed</h3>
                  <p class="text-[var(--color-text-secondary)] font-light">
                    Thank you! We've received your request and will contact you shortly to confirm the exact time.
                  </p>
                </div>
                <button 
                  (click)="resetForm()"
                  class="bg-transparent border border-[var(--color-electric)] text-[var(--color-electric)] px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:bg-[var(--color-electric)] hover:text-white glow-electric-hover w-full mt-4"
                >
                  Book Another
                </button>
              </div>
            } @else {
              <h3 class="font-display text-2xl font-semibold text-[var(--color-text-primary)] mb-8 relative z-10">Request a Consultation</h3>
              
              @if (status() === 'error') {
                <div class="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-6 relative z-10">
                  {{ errorMessage() }}
                </div>
              }

              <form [formGroup]="bookingForm" (ngSubmit)="onSubmit()" class="space-y-6 relative z-10">
                <div class="space-y-2">
                  <label for="fullName" class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)]">Full Name</label>
                  <input id="fullName" type="text" formControlName="fullName" class="w-full bg-transparent border-b border-white/10 py-3 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-electric)] transition-colors" placeholder="John Doe" />
                  @if (bookingForm.get('fullName')?.touched && bookingForm.get('fullName')?.invalid) {
                    <span class="text-xs text-red-400">Name is required</span>
                  }
                </div>
                
                <div class="space-y-2">
                  <label for="phoneNumber" class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)]">Phone Number</label>
                  <input id="phoneNumber" type="tel" formControlName="phoneNumber" class="w-full bg-transparent border-b border-white/10 py-3 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-electric)] transition-colors" placeholder="+91 98765 43210" />
                  @if (bookingForm.get('phoneNumber')?.touched && bookingForm.get('phoneNumber')?.invalid) {
                    <span class="text-xs text-red-400">Valid phone number is required</span>
                  }
                </div>

                <div class="space-y-2">
                  <label for="emailAddress" class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)]">Email Address</label>
                  <input id="emailAddress" type="email" formControlName="emailAddress" class="w-full bg-transparent border-b border-white/10 py-3 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-electric)] transition-colors" placeholder="john@example.com" />
                  @if (bookingForm.get('emailAddress')?.touched && bookingForm.get('emailAddress')?.invalid) {
                    <span class="text-xs text-red-400">Valid email is required</span>
                  }
                </div>

                <div class="space-y-2">
                  <label for="preferredDate" class="text-xs uppercase tracking-widest text-[var(--color-text-secondary)]">Preferred Date</label>
                  <input 
                    id="preferredDate" 
                    type="datetime-local" 
                    formControlName="preferredDate" 
                    class="w-full bg-transparent border-b border-white/10 py-3 text-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-electric)] transition-colors cursor-pointer [color-scheme:dark]" 
                  />
                  @if (bookingForm.get('preferredDate')?.touched && bookingForm.get('preferredDate')?.invalid) {
                    <span class="text-xs text-red-400">Date is required</span>
                  }
                </div>

                <div class="pt-8">
                  <button 
                    type="submit" 
                    [disabled]="status() === 'loading'"
                    class="w-full bg-[var(--color-electric)] text-white px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    [class.glow-electric-hover]="status() !== 'loading'"
                  >
                    @if (status() === 'loading') {
                      <mat-icon class="animate-spin">autorenew</mat-icon>
                      <span>Processing...</span>
                    } @else {
                      <span>Book Consultation</span>
                    }
                  </button>
                </div>
              </form>
            }
          </div>

        </div>
      </div>
    </section>
  `
})
export class LocationsComponent {
  private bookingService = inject(BookingService);
  private fb = inject(FormBuilder);

  status = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  errorMessage = signal('');

  bookingForm = this.fb.group({
    fullName: ['', Validators.required],
    phoneNumber: ['', [Validators.required, Validators.minLength(8)]],
    emailAddress: ['', [Validators.required, Validators.email]],
    preferredDate: ['', Validators.required]
  });

  onSubmit() {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    this.status.set('loading');
    this.errorMessage.set('');

    const formValue = this.bookingForm.value;
    const requestData = {
      fullName: formValue.fullName || '',
      phoneNumber: formValue.phoneNumber || '',
      emailAddress: formValue.emailAddress || '',
      preferredDate: formValue.preferredDate || ''
    };

    this.bookingService.bookConsultation(requestData).subscribe({
      next: () => {
        this.status.set('success');
      },
      error: (err) => {
        console.error('Booking failed', err);
        this.status.set('error');
        this.errorMessage.set(err.error?.error || 'An error occurred. Please try again.');
      }
    });
  }

  resetForm() {
    this.status.set('idle');
    this.bookingForm.reset();
  }
}
