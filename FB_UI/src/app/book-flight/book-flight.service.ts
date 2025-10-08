import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { throwError, Observable, of } from 'rxjs';
import { Flights } from '../shared/Flight';

@Injectable()
export class BookFlightService {
  flightDetail!: any;
  error!: any;
  errorMessage!: String;
  constructor(private http: HttpClient) { }

  bookFlight(data: any): Observable<any> {
    //Consume the exposed URI's specified in QP 
      return this.http.post('http://localhost:1020/flights', data);
    //return of([]);
  }

  getAllFlights(): Observable<Flights[]> {
    //Consume the exposed URI's specified in QP 
    //return of([]);
     return this.http.get<Flights[]>('http://localhost:1020/flights');
  }

  updateFlight(flightId: any, data: any): Observable<any> {
    //Consume the exposed URI's specified in QP 
     return this.http.put(`http://localhost:1020/flights/${flightId}`, data);
   // return of([]);
  }
}
