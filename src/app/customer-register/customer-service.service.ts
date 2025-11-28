import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customer } from '../Model/Customer';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerServiceService {

  // private apiUrl = 'http://localhost:8080/NihilentBank/register'; // replace with your actual API URL

  // constructor(private http: HttpClient) {}

  // registerCustomer(customer: Customer): Observable<any> {
  //   return this.http.post(this.apiUrl, customer);
  // }
}
