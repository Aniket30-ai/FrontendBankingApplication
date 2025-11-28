import { Component } from '@angular/core';

import { CreditCardRequest } from '../Model/CreditCard';
import { HttpClient, HttpClientModule } from '@angular/common/http';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import { RouterLink, RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-credit-card-request',
  standalone: true,
  imports: [FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatListModule,
    CommonModule,
    RouterModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSliderModule,
    MatButtonModule,
    MatCardModule,
    MatStepperModule,
    MatIconModule,
    MatSelectModule,MatTableModule],
  templateUrl: './credit-card-request.component.html',
  styleUrl: './credit-card-request.component.css'
})
export class CreditCardRequestComponent {


  private apiUrl = 'http://localhost:8085/NihilentBank';


  requests: CreditCardRequest[] = [];
  message = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadRequests();
  }


  
   getPendingRequests(): Observable<CreditCardRequest[]> {
    return this.http.get<CreditCardRequest[]>(`${this.apiUrl}/admin/requests`);
  }

  approveRequest(id: number): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/admin/approve/${id}`, {});
  }

  
  loadRequests() {
    this.getPendingRequests().subscribe(res => {
      this.requests = res;
    });
  }

  approve(id?: number) {
    if (!id) return;
    this.approveRequest(id).subscribe(() => {
      this.message = 'Request approved.';
      this.loadRequests();
    });
  }

}
