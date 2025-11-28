import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { response } from 'express';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-link-account',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule,MatCardModule,HttpClientModule,CommonModule,MatFormFieldModule,MatInputModule,MatButtonModule,MatIconModule],
  templateUrl: './link-account.component.html',
  styleUrl: './link-account.component.css'
})
export class LinkAccountComponent  implements OnInit{
  linkForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  upiId: string | null = null; // Holds the UPI ID if exists
  qrCodeUrl: string | null = null;

  showCreateForm: boolean = true; // true = show form, false = show UPI ID

  private baseUrl = 'http://localhost:8085/NihilentBank';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.linkForm = this.fb.group({
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      accountNumber: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Check if UPI ID exists in localStorage
    const storedUpi = localStorage.getItem('upiId');
    if (storedUpi) {
      this.upiId = storedUpi;
      this.showCreateForm = false;
      this.loadQrCode(this.upiId);
    }
  }

  /* ------------------- SUBMIT FORM -------------------- */
  onSubmit() {
    if (this.linkForm.invalid) return;

    const mobileNumber = this.linkForm.value.mobileNumber;
    const accountNumber = this.linkForm.value.accountNumber;

    const apiUrl = `${this.baseUrl}/user/linkAccount`;
    const params = new HttpParams()
      .set('mobileNumber', mobileNumber)
      .set('accountNumber', accountNumber);

    this.http.get(apiUrl, { params, responseType: 'text' }).subscribe({
      next: (res: string) => {
        this.upiId = res;
        localStorage.setItem('upiId', res);

        this.successMessage = 'Account linked successfully! UPI ID: ' + res;
        this.errorMessage = '';
        this.showCreateForm = false; // Hide form after creation
        this.linkForm.reset();

        // Load QR code for the new UPI ID
        this.loadQrCode(this.upiId);
      },
      error: (error) => {
        let errorMessage = 'Something went wrong!';
        try {
          const parsedError = JSON.parse(error.error);
          errorMessage = parsedError.message || errorMessage;
        } catch (e) {
          console.error('Failed to parse error:', e);
        }

        this.errorMessage = errorMessage;
        this.successMessage = '';
      }
    });
  }

  /* ------------------- LOAD QR CODE -------------------- */
  loadQrCode(upiId: string) {
    this.getQrCode(upiId).subscribe({
      next: (blob) => {
        const reader = new FileReader();
        reader.onload = () => {
          this.qrCodeUrl = reader.result as string; // Base64 QR image
        };
        reader.readAsDataURL(blob);
      },
      error: (err) => {
        localStorage.removeItem('upiId');
        console.error('Error loading QR code:', err);
      }
    });
  }

  /* ------------------- QR CODE API -------------------- */
  getQrCode(upiId: string): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/getQRCode/${upiId}`, { responseType: 'blob' });
  }
}

// @Component({
//   selector: 'app-qr-code',
//   template: `
//     <div *ngIf="qrCodeUrl; else loading">
//       <img [src]="qrCodeUrl" alt="UPI QR Code" />
//     </div>
//     <ng-template #loading>
//       <p>Loading QR Code...</p>
//     </ng-template>
//   `
// })
// export class QrCodeComponent implements OnInit {
//   qrCodeUrl: string | null = null;

//   upiId: string = '9876543210@MyBank'; // 👈 Replace with dynamic UPI ID

//   constructor(private qrCodeService: QrCodeService) {}


// }
