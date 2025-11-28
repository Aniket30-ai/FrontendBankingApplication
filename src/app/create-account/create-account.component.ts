import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Customer } from '../Model/Customer';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [HttpClientModule,CommonModule,FormsModule,ReactiveFormsModule,MatFormFieldModule,MatInputModule,
MatSelectModule,MatCardModule,MatDatepickerModule,MatNativeDateModule,MatButtonModule,MatListModule,MatIconModule


  ],
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.css'
})
export class CreateAccountComponent {
  activeSection: string = 'create';
today: Date = new Date();
  accountForm: FormGroup;
  updateForm: FormGroup;
  getForm: FormGroup;
  deleteForm: FormGroup;

  accountDetails: any = null;
  successMessage = '';
  errorMessage = '';
  accountNumber: any = null;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    // Create Account Form
    this.accountForm = this.fb.group({
      accountType: ['', Validators.required],
      dateOfBirth: ['', Validators.required], // ✅ Updated to match HTML
      balance: ['', [Validators.required, Validators.min(1000)]],
      panCard: ['', [
        Validators.required,
        Validators.pattern('^[A-Z]{5}[0-9]{4}[A-Z]{1}$') // ✅ PAN pattern fixed
      ]],
      adharCard: ['', [Validators.required, Validators.pattern('[0-9]{12}')]],
      accountStatus: ['', Validators.required],
      customerDto: this.fb.group({
        mobileNumber: ['', [Validators.required, Validators.pattern(/^(?!([0-9])\1{9})\d{10}$/)]]
      })
    });

    // Update Account Form
    this.updateForm = this.fb.group({
      accountNumber: ['', Validators.required],
      panCard: ['', Validators.required]
    });

    // Get Account Form
    this.getForm = this.fb.group({
      accountNumber: ['', Validators.required]
    });

    // Delete Account Form
    this.deleteForm = this.fb.group({
      accountNumber: ['', Validators.required]
    });
  }

  setSection(section: string) {
    this.activeSection = section;
    this.successMessage = '';
    this.errorMessage = '';
  }



 showSmallSaveAlert(): void {
   Swal.fire({
  position: 'top-end',
  icon: 'success',
  title: 'Account Created Successfully',
  showConfirmButton: false,
  timer: 1500,
  width: '500px',
  customClass: {
    popup: 'custom-swal-height'
  }
});
  }


  // ✅ Create Account
  onSubmit() {
    if (this.accountForm.valid) {
      const url = 'http://localhost:8085/NihilentBank/admin/createAccount';
      this.http.post(url, this.accountForm.value).subscribe({
        next: (acc) => {
          this.accountNumber = acc;
          this.successMessage = '✅ Account successfully created: ' + acc;
          this.errorMessage = '';
          // alert("✅ Account Created Successfully");

          // this.showSmallSaveAlert();
          this.accountForm.reset();
        },
        error: () => {
          this.successMessage = '';
          this.errorMessage = '❌ Failed to create account. Try again.';
        }
      });
    }
  }

  // ✅ Placeholder for Update (you can implement PUT request here)
  onUpdate() {
    console.log('Update Account:', this.updateForm.value);
    alert("📝 Update account logic here");
  }

  // ✅ Search for Account
  onSearch() {
    const accountNumber = this.getForm.get('accountNumber')?.value;
    if (!accountNumber) {
      this.errorMessage = 'Please enter an account number';
      this.accountDetails = null;
      return;
    }

    const url = `http://localhost:8085/NihilentBank/admin/accountDetails/${accountNumber}`;
    this.http.get(url).subscribe({
      next: (data) => {
        this.accountDetails = data;
        this.errorMessage = '';
      },
      error: (err) => {
        this.accountDetails = null;
        this.errorMessage = 'Account not found or error occurred.';
        console.error(err);
      }
    });
  }




  setActiveSection(section: string) {
  this.activeSection = section;
  if (section === 'delete') {
    // const mobileNumber = localStorage.getItem('mobileNumber');
    
      this.onDelete();
    
  }
}
  // ✅ Placeholder for Delete
 onDelete() {
  debugger;

  const accountNumber = this.deleteForm.get('accountNumber')?.value;

  if (!accountNumber) {
    this.errorMessage = 'Please enter an account number';
    this.successMessage = '';
    this.accountDetails = null;
    return;
  }

  const url = `http://localhost:8085/NihilentBank/admin/accountDelete/${accountNumber}`;

  this.http.delete(url, { responseType: 'text' }).subscribe({
    next: (data) => {
    localStorage.removeItem('accountNumber');
localStorage.removeItem('upiId');
      this.accountDetails = data;
      this.errorMessage = '';
      this.successMessage = 'Account deleted successfully!';
      console.log('Response:', data);
    },
    error: (err) => {
      this.accountDetails = null;
      this.successMessage = '';
      this.errorMessage = err.error || 'Account not found or error occurred.';
      console.error(err);
    }
  });
}
}