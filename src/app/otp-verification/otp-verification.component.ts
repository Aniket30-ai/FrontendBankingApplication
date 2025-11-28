import { Component, inject, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-otp-verification',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    HttpClientModule

    
  ],
  templateUrl: './otp-verification.component.html',
  styleUrls: ['./otp-verification.component.css']
})
export class OtpVerificationComponent implements OnInit, OnDestroy {
  otpForm!: FormGroup;
  otpControls = [0, 1, 2, 3]; // For looping through inputs
  // defaultOtp: string = '1234';

router=inject(Router);

  timer: number = 60;
  intervalId: any;
  isResendDisabled = true;
  isBrowser: boolean = false;




  http=inject(HttpClient);
  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,

    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.otpForm = this.fb.group({});
    this.initializeFormControls();
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.startTimer();
    }
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

initializeFormControls(): void {
  for (let i = 0; i < this.otpControls.length; i++) {
    this.otpForm.addControl(
      i.toString(),
      this.fb.control('', [
        Validators.required,
        Validators.pattern(/^[0-9]$/)
      ])
    );
  }
}

  onOtpInput(event: any, index: number): void {
    const value = event.target.value;
    if (value && index < this.otpControls.length - 1) {
      const next = document.getElementById(`otp-${index + 1}`);
      if (next) next.focus();
    } else if (!value && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      if (prev) prev.focus();
    }
  }
onSubmit(): void {
  if (this.otpForm.valid) {
    const otp = Object.values(this.otpForm.value).join('');

    this.http.post<any>(`http://localhost:9090/verifyotp?emailId=ani@gmail.com&otp=${otp}`, {})
      .subscribe({
        next: (response) => {
          console.log('OTP verification response:', response);

          // Assuming the backend returns a boolean or a success flag in the response
          if (response === true || response?.success === true) {
            this.showSuccessMessage();
            this.router.navigate(['/layout']);
          } else {
            this.showErrorMessage();
          }
        },
        error: () => {
          this.showErrorMessage();
        }
      });

    console.log('Submitted OTP:', otp);
  }
}

  resendOtp(): void {
    console.log('Resending OTP...');
    // this.updateOtp('1234');
    this.resetTimer();
    this.snackBar.open('OTP has been resent.', 'Close', {
      duration: 3000
    });
  }


  startTimer(): void {
    this.timer = 60;
    this.isResendDisabled = true;

    this.intervalId = setInterval(() => {
      this.timer--;
      if (this.timer === 0) {
        this.isResendDisabled = false;
        clearInterval(this.intervalId);
      }
    }, 1000);
  }

  resetTimer(): void {
    clearInterval(this.intervalId);
    this.startTimer();
  }

  showSuccessMessage(): void {
    this.snackBar.open('OTP Verified Successfully!', 'Close', {
      duration: 3000,
      panelClass: ['snack-success']
    });
  }

  showErrorMessage(): void {
    this.snackBar.open('Invalid OTP. Please try again.', 'Close', {
      duration: 3000,
      panelClass: ['snack-error']
    });
  }
}
