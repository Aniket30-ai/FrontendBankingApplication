import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Customer } from '../Model/Customer';
import { CommonModule } from '@angular/common';
import { CustomerServiceService } from './customer-service.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatOptionModule } from '@angular/material/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { SuccessDialogComponentComponent } from '../success-dialog-component/success-dialog-component.component';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CustomValidators } from './CustomValidators';
// import { SuccessDialogComponent } from '../success-dialog/success-dialog.component';
@Component({
  selector: 'app-customer-register',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule,CommonModule,HttpClientModule,MatFormFieldModule,MatInputModule
    ,MatSelectModule,MatButtonModule,MatCardModule,MatOptionModule,SuccessDialogComponentComponent,MatDialogModule
  ,RouterLink,MatIconModule],
  templateUrl: './customer-register.component.html',
  styleUrl: './customer-register.component.css'
})


export class CustomerRegisterComponent implements OnInit {


    http =inject(HttpClient);
registrationForm: FormGroup;
// hidePassword = true;
  dialog=inject(MatDialog)
hidePassword = true;
hideConfirmPassword = true;
  constructor(private fb: FormBuilder) {
    this.registrationForm = this.fb.group({
      mobileNumber: ['', [Validators.required, Validators.pattern(/^(?!([0-9])\1{9})\d{10}$/)]],
     countryCode: ['+91', Validators.required],
      
     name: ['', [Validators.required, Validators.pattern(/^[A-Z][a-z]+$/)]],
      emailId: ['', [Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
      gender: [''],
      confirmPassword: ['', Validators.required],
      password: ['', Validators.compose([

          Validators.required,
          CustomValidators.patternValidator(/\d/,{
            hasNumber :true
          })
,
     CustomValidators.patternValidator(/[A-Z]/,{
            hasCapitalCase :true
          })
,
    CustomValidators.patternValidator(/[a-z]/,{
            hasSmallCase :true
          })
,

  CustomValidators.patternValidator(/[!@#$%^&*?]/,{
            hasSpecialCharacters :true
          })
,


  Validators.minLength(7),
  Validators.maxLength(20)
      ])],
      address: ['', Validators.required],
      
      // roles: ['', Validators.required]
    }
  ,{ validators: this.passwordsMatchValidator });
  }
  ngOnInit(): void {
    this.registrationForm.get('confirmPassword')?.valueChanges.subscribe(() => {
    this.registrationForm.updateValueAndValidity({ onlySelf: false, emitEvent: false });
  });
  }
   

  
 passwordsMatchValidator(group: FormGroup): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password && confirmPassword && password !== confirmPassword
      ? { passwordMismatch: true }
      : null;
  }

onSubmit() {
  if (this.registrationForm.valid) {
    const customer: Customer = this.registrationForm.value;

    this.http.post("http://localhost:8085/NihilentBank/register", customer, {
      responseType: 'text' 
    }).subscribe((res: any) => {
      // Show popup on success
      this.dialog.open(SuccessDialogComponentComponent, {
        data: {
          title: 'Registration Successful',
          message: 'The customer has been registered successfully!',
          dialogRef: this.dialog
        }
      });

      this.registrationForm.reset();
    }, error => {
      // Optional: Handle error
      this.dialog.open(SuccessDialogComponentComponent, {
        data: {
          title: 'Registration Failed',
          message: 'There was an error while registering. Please try again.',
          dialogRef: this.dialog
        }
      });
    });
  } else {
    this.registrationForm.markAllAsTouched();
  }
}






}
