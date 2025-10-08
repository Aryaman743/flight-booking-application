import { Component, OnInit } from '@angular/core';
import { ViewDetailsService } from "./view-details.service";
import { FlightBooking } from '../shared/FlightBooking';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-view-details',
  templateUrl: './view-details.component.html',
  styleUrls: ['./view-details.component.css'],
  providers: [ViewDetailsService]
})
export class ViewDetailsComponent implements OnInit {
  flightDetails: FlightBooking[]=[];
  successMessage: string='';
  errorMessage: string='';
  
  constructor(private viewService: ViewDetailsService) { }

  ngOnInit() {
    this.view();
  }

  view() {

    this.viewService.view().subscribe({
      next: (data: FlightBooking[]) => {
        this.flightDetails = data;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load flight bookings.';
      }
    });

  }

  delete(id: any) {

    this.viewService.delete(id).subscribe({
      next: () => {
        this.flightDetails = this.flightDetails.filter(f => f.bookingId !== id);
        this.successMessage = `Successfully deleted Id: ${id}`;
        this.errorMessage = '';
      },
      error: (err) => {
        this.errorMessage = `Failed to delete booking with Id: ${id}`;
        this.successMessage = '';
      }
    });

  }
}
