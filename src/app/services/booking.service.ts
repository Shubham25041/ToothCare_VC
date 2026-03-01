import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BookingRequest {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  preferredDate: string;
}

export interface BookingResponse {
  success: boolean;
  bookingId?: number;
  message?: string;
  error?: string;
  warning?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private http = inject(HttpClient);

  bookConsultation(data: BookingRequest): Observable<BookingResponse> {
    return this.http.post<BookingResponse>('/api/bookings', data);
  }
}
