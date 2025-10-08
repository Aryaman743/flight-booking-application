import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, FormControl } from '@angular/forms';
import { BookFlightService } from "./book-flight.service";
import { Flights } from '../shared/Flight';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-book-flight',
  templateUrl: './book-flight.component.html',
  styleUrls: ['./book-flight.component.css'],
  providers: [BookFlightService]
})
export class BookFlightComponent implements OnInit {

  errorMessage!: string;
  successMessage!: string;
  flights!: Flights[];
  bookingForm!: FormGroup;
  

  constructor(private fb: FormBuilder, private bookFlightService: BookFlightService) { }

  ngOnInit() {
    //Create the bookingForm FormGroup and get all the flight details
    
  this.bookingForm = this.fb.group({
      passengerName: ['', Validators.required],
      noOfTickets: [null, [Validators.required, Validators.min(1)]],
      flightId: ['', [Validators.required, this.validateFlight.bind(this)]]
    });

    this.bookFlightService.getAllFlights().subscribe({
      next: (data) => this.flights = data,
      error: () => this.errorMessage = 'Failed to load flights.'
    });
  

  }
  book() {
    // Code the method here
    console.log('Booking form submitted:', this.bookingForm.value);
this.errorMessage = '';
    this.successMessage = '';

    if (this.bookingForm.invalid) {
      this.errorMessage = 'Please correct the errors in the form.';
      return;
    }

    const { passengerName, noOfTickets, flightId } = this.bookingForm.value;
    const flight = this.flights.find(f => f.flightId === flightId);

    if (!flight) {
      this.errorMessage = 'Flight unavailable!';
      return;
    }
    if(flight.status==='cancelled'){
      
this.errorMessage = 'Flight cancelled!';
      return;
    }

    if (flight.availableSeats < noOfTickets) {
      this.errorMessage = 'Requested number of seats unavailable';
      return;
    }

    const fare = flight.pricePerTicket * noOfTickets;

    this.bookFlightService.bookFlight({ passengerName, flightId, noOfTickets, fare }).subscribe({
      next: (res) => {
        this.bookFlightService.updateFlight(flightId, flight.availableSeats - noOfTickets).subscribe({
          next: () => {
            this.successMessage = 'Flight booked successfully!';
            this.bookingForm.reset();
          },
          error: () => this.errorMessage = 'Failed to update flight seats.'
        });
      },
      error: () => this.errorMessage = 'Booking failed!'
    });
  }

    

  

 validateFlight(c: FormControl) {
  
   const value = c.value;
    const pattern = /^[A-Z]{3}-\d{3}$/;
    return pattern.test(value) ? null : { flightError: true };

 }
}

//function book() {
  //throw new Error('Function not implemented.');
//}

//function validateFlight(c: any, FormControl: typeof FormControl) {
 // throw new Error('Function not implemented.');
//}
  /* 
     Code the validator here
     Use flightError as the property
 */





