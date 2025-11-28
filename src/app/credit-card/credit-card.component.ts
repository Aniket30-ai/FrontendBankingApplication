import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { CreditCardRequest } from '../Model/CreditCard';

@Component({
  selector: 'app-credit-card',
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
  templateUrl: './credit-card.component.html',
  styleUrl: './credit-card.component.css'
})
export class CreditCardComponent {




   userId  = '';
   accountNumber: number | null = null;
  message = '';

    private apiUrl = 'http://localhost:8085/NihilentBank';

  constructor(private http: HttpClient) { }

apply(accountNumber: number): Observable<string> {
  return this.http.post<string>(`${this.apiUrl}/apply/${accountNumber}`, {});
}

applyCreditCard() {
  if (this.accountNumber === undefined || this.accountNumber === null) {
    this.message = 'Please enter a valid account number.';
    return;
  }

  this.apply(this.accountNumber).subscribe(
    res => {
      this.message = res;
    },
    err => {
      this.message = 'Error submitting application.';
    }
  );
}




request: CreditCardRequest | null = null;

getStatus(accountNumber: number): Observable<CreditCardRequest> {
    return this.http.get<CreditCardRequest>(`${this.apiUrl}/status/${accountNumber}`);
  }



  

  checkStatus() {
    if (!this.accountNumber) {
    this.message = 'Please enter a valid account number.';
    this.request = null;
    return;
  }
    this.getStatus(this.accountNumber).subscribe(
      res => {
        this.request = res;
        this.message = '';
      },
      err => {
        this.message = 'No application found for this user.';
        this.request = null;
      }
    );
  }


  private apiUrl2 = 'http://localhost:8080/NihilentBank/showCreditCard';
  // card: CreditCard | null = null;
  userId2: number = 1; // Change dynamically if needed
  errorMessage: string = '';
  getCardById(id: number): Observable<any> {
    debugger;
    return this.http.get<any>(`${this.apiUrl2}/${id}`);
  }




 card: CreditCardRequest | null = null;
  fetchCard() {
    this.getCardById(1).subscribe({
      next: (data) => (this.card = data),
      error: (err) => {
        this.errorMessage = 'Credit card not found or error occurred';
        this.card = null;
      }
    });
  }

get maskedCardNumber(): string {
  return this.card?.cardNumber
    ? this.card.cardNumber.replace(/\d{4}(?= \d{4})/g, '****')
    : '';
}
  get maskedCvv(): string {
    return '***';
  }
}
