import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UiService } from '../../services/ui.service';
import { BookingService } from '../../services/booking.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-booking-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  template: `
    @if (uiService.isBookingModalOpen()) {
      <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <!-- Backdrop -->
        <div 
          class="absolute inset-0 bg-[var(--color-navy)]/80 backdrop-blur-md transition-opacity"
          (click)="closeModal()"
          (keydown.enter)="closeModal()"
          (keydown.space)="closeModal()"
          tabindex="0"
          role="button"
          aria-label="Close modal"
        ></div>

        <!-- Modal Content -->
        <div class="relative w-full max-w-lg bg-[var(--color-navy-light)] rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden shadow-black/50 animate-in fade-in zoom-in-95 duration-300">
          
          <!-- Close Button -->
          <button 
            (click)="closeModal()"
            class="absolute top-6 right-6 text-[var(--color-text-secondary)] hover:text-white transition-colors z-10"
          >
            <mat-icon>close</mat-icon>
          </button>

          <div class="p-8 md:p-12 relative">
            <div class="absolute top-0 right-0 w-64 h-64 bg-[var(--color-electric)]/10 blur-[100px] rounded-full pointer-events-none"></div>
            
            @if (status() === 'success') {
              <div class="flex flex-col items-center justify-center text-center py-8 space-y-6 relative z-10">
                <div class="w-20 h-20 rounded-full bg-[var(--color-electric)]/20 flex items-center justify-center text-[var(--color-electric)] glow-electric">
                  <mat-icon class="scale-150">check_circle</mat-icon>
                </div>
                <div>
                  <h3 class="font-display text-3xl font-bold text-[var(--color-text-primary)] mb-2">Booking Confirmed</h3>
                  <p class="text-[var(--color-text-secondary)] font-light">
                    Thank you! We've received your request and will contact you shortly to confirm the exact time.
                  </p>
                  @if (warningMessage()) {
                    <div class="mt-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 p-4 rounded-xl text-sm text-left">
                      <div class="flex items-start space-x-2">
                        <mat-icon class="text-yellow-400 scale-75 mt-0.5">warning</mat-icon>
                        <span>{{ warningMessage() }}</span>
                      </div>
                    </div>
                  }
                </div>
                <button 
                  (click)="closeModal()"
                  class="bg-transparent border border-[var(--color-electric)] text-[var(--color-electric)] px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:bg-[var(--color-electric)] hover:text-white glow-electric-hover w-full mt-4"
                >
                  Done
                </button>
              </div>
            } @else {
              <div class="relative z-10">
                <h3 class="font-display text-3xl font-bold text-[var(--color-text-primary)] mb-2">Book Consultation</h3>
                <p class="text-[var(--color-text-secondary)] text-sm mb-8 font-light">Take the first step towards your perfect smile.</p>
                
                @if (status() === 'error') {
                  <div class="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-6">
                    {{ errorMessage() }}
                  </div>
                }

                <form [formGroup]="bookingForm" (ngSubmit)="onSubmit()" class="space-y-5">
                  <div class="space-y-1.5">
                    <label for="modalFullName" class="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">Full Name</label>
                    <input 
                      id="modalFullName" 
                      type="text" 
                      formControlName="fullName"
                      class="w-full bg-transparent border-b border-white/10 py-2 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-electric)] transition-colors" 
                      placeholder="John Doe" 
                    />
                    @if (bookingForm.get('fullName')?.touched && bookingForm.get('fullName')?.invalid) {
                      <span class="text-xs text-red-400">Name is required</span>
                    }
                  </div>
                  
                  <div class="space-y-1.5">
                    <label for="modalPhoneNumber" class="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">Phone Number</label>
                    <input 
                      id="modalPhoneNumber" 
                      type="tel" 
                      formControlName="phoneNumber"
                      class="w-full bg-transparent border-b border-white/10 py-2 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-electric)] transition-colors" 
                      placeholder="+91 98765 43210" 
                    />
                    @if (bookingForm.get('phoneNumber')?.touched && bookingForm.get('phoneNumber')?.invalid) {
                      <span class="text-xs text-red-400">Valid phone number is required</span>
                    }
                  </div>

                  <div class="space-y-1.5">
                    <label for="modalEmailAddress" class="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">Email Address</label>
                    <input 
                      id="modalEmailAddress" 
                      type="email" 
                      formControlName="emailAddress"
                      class="w-full bg-transparent border-b border-white/10 py-2 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-electric)] transition-colors" 
                      placeholder="john@example.com" 
                    />
                    @if (bookingForm.get('emailAddress')?.touched && bookingForm.get('emailAddress')?.invalid) {
                      <span class="text-xs text-red-400">Valid email is required</span>
                    }
                  </div>

                  <div class="space-y-1.5">
                    <label for="modalPreferredDate" class="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">Preferred Date</label>
                    <input 
                      id="modalPreferredDate" 
                      type="datetime-local" 
                      formControlName="preferredDate"
                      class="w-full bg-transparent border-b border-white/10 py-2 text-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-electric)] transition-colors cursor-pointer [color-scheme:dark]" 
                    />
                    @if (bookingForm.get('preferredDate')?.touched && bookingForm.get('preferredDate')?.invalid) {
                      <span class="text-xs text-red-400">Date is required</span>
                    }
                  </div>

                  <div class="pt-6">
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
                        <span>Confirm Booking</span>
                      }
                    </button>
                  </div>
                </form>
              </div>
            }
          </div>
        </div>
      </div>
    }
  `
})
export class BookingModalComponent {
  uiService = inject(UiService);
  private bookingService = inject(BookingService);
  private fb = inject(FormBuilder);

  status = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  errorMessage = signal('');
  warningMessage = signal('');

  bookingForm = this.fb.group({
    fullName: ['', Validators.required],
    phoneNumber: ['', [Validators.required, Validators.minLength(8)]],
    emailAddress: ['', [Validators.required, Validators.email]],
    preferredDate: ['', Validators.required]
  });

  closeModal() {
    this.uiService.closeBookingModal();
    // Reset form after a short delay to allow animation to finish
    setTimeout(() => {
      this.status.set('idle');
      this.warningMessage.set('');
      this.bookingForm.reset();
    }, 300);
  }

  onSubmit() {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    this.status.set('loading');
    this.errorMessage.set('');
    this.warningMessage.set('');

    const formValue = this.bookingForm.value;
    const requestData = {
      fullName: formValue.fullName || '',
      phoneNumber: formValue.phoneNumber || '',
      emailAddress: formValue.emailAddress || '',
      preferredDate: formValue.preferredDate || ''
    };

    this.bookingService.bookConsultation(requestData).subscribe({
      next: (response) => {
        this.status.set('success');
        if (response.warning) {
          this.warningMessage.set(response.warning);
        }
      },
      error: (err) => {
        console.error('Booking failed', err);
        this.status.set('error');
        this.errorMessage.set(err.error?.error || 'An error occurred. Please try again.');
      }
    });
  }
}
