import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { TreatmentsComponent } from '../../components/treatments/treatments.component';
import { TechnologyComponent } from '../../components/technology/technology.component';
import { DoctorComponent } from '../../components/doctor/doctor.component';
import { GalleryComponent } from '../../components/gallery/gallery.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { FinalCtaComponent } from '../../components/final-cta/final-cta.component';
import { InteriorComponent } from '../../components/interior/interior.component';
import { LocationsComponent } from '../../components/locations/locations.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { BookingModalComponent } from '../../components/booking-modal/booking-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    TreatmentsComponent,
    TechnologyComponent,
    DoctorComponent,
    GalleryComponent,
    TestimonialsComponent,
    FinalCtaComponent,
    InteriorComponent,
    LocationsComponent,
    FooterComponent,
    BookingModalComponent
  ],
  template: `
    <div class="min-h-screen bg-[var(--color-navy)] text-[var(--color-text-primary)]">
      <app-navbar></app-navbar>
      <main>
        <app-hero></app-hero>
        <app-treatments></app-treatments>
        <app-technology></app-technology>
        <app-doctor></app-doctor>
        <app-gallery></app-gallery>
        <app-testimonials></app-testimonials>
        <app-final-cta></app-final-cta>
        <app-interior></app-interior>
        <app-locations></app-locations>
      </main>
      <app-footer></app-footer>
      <app-booking-modal></app-booking-modal>
    </div>
  `
})
export class HomeComponent {}
