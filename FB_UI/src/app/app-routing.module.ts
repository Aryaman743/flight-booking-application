import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BookFlightComponent } from './book-flight/book-flight.component';
import { ViewDetailsComponent } from './view-details/view-details.component';
//Add required imports


const routes: Routes = [
  //configure the routes here
  
 { path: 'book', component: BookFlightComponent },
  { path: 'view', component: ViewDetailsComponent },
  {path :'Book Flight', component:BookFlightComponent},
  {path:'View Details', component:ViewDetailsComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
