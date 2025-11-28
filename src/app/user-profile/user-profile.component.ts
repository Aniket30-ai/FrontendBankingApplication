import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { MenueConstant } from '../Model/MenueConstant';
import { response } from 'express';
import { Observable } from 'rxjs';

import { MatRadioModule } from '@angular/material/radio';
@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [MatCardModule,MatProgressSpinnerModule, MatTableModule,
    MatIconModule,MatCard,
    MatButtonModule, FormsModule ,MatRadioModule,MatListModule,MatFormFieldModule,MatInputModule,MatSelectModule,MatButtonModule,ReactiveFormsModule,CommonModule,HttpClientModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent implements OnInit{
 http = inject(HttpClient);

 snackBar=inject(MatSnackBar);
  activeSection: string = 'userProfile';

  displayedColumns: string[] = ['id', 'accountNumber', 'holderName', 'bankName', 'actions'];
 AccountDetails: any = {};
  // activeSection = 'bankDetails'; 
  profile: any = null;

  bankData:any=null;
  loading = false;

  bankLoading = false;
  error = '';
 mobileNumberString: any | null;
 
 mobileNumber: number =0;
 accountNumber: number =0;
 private url="http://localhost:8085/NihilentBank/user";



  newBeneficiary = {
     bankAccount:({
    accountNumber: [null]
  }),
    accountHolderName: ''
  };


  beneficiaryAccounts: any[] = [];



  addSuccess = false;
  user = {
    name: '',
    email: '',
    mobile: '',
    address: ''
  };


  bank ={
accountNumber:'',
     bankName:'',
     ifscCode:'',
     accountType:'',
     balance:0
  } ;

  upiId :string='';
  name:string='';
  updateForm!: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder) {


    
    const mobileNumberStr = localStorage.getItem('mobileNumber');


    this.mobileNumber=Number(mobileNumberStr);


   const name = localStorage.getItem('name');
this.name = name ?? '';
const accountNumberStr = localStorage.getItem('accountNumber');


    this.accountNumber=Number(accountNumberStr);


    const upiId = localStorage.getItem('upiId');


    // this.upiId=upiId;









  }

  ngOnInit(): void {
    // Initialize the update form with user data


    this.updateForm = this.fb.group({
      name: [this.user.name],
      email: [this.user.email, [ Validators.email]],
      mobile: [this.user.mobile, [ Validators.pattern(/^\d{10}$/)]],
      address: [this.user.address],
    });

    // Optionally load profile on init
    this.fetchProfile();
     this.getAccountStatus();
     this.getBeneficiaryAccounts(); 
     this.fetchBankDetails();
     this.fetchUpiId();
     this.featchOR();
      this.getAccountStatus();
     // Load beneficiaries when the component loads
  }

  setSection(section: string) {
    this.activeSection = section;
    this.clearMessages();

    if (section === 'userProfile') {
      this.fetchProfile();
    }
  }





  // onUpdate() {
  
  // }

  clearMessages() {
    this.successMessage = '';
    this.errorMessage = '';
  }
 
  // upiId :String='';



// bankData: any = null;
accountStatus: any = null;
selectedAccountType: string | null = null;
// bankLoading = false;
// mobileNumber = localStorage.getItem('mobile') || '';

getAccountStatus() {
  this.bankLoading = true;

  this.http.get(`http://localhost:8085/accountStatus/${this.mobileNumber}`)
    .subscribe({
      next: (res: any) => {
        this.bankLoading = false;
        this.accountStatus = res;  // Example: { status: "PENDING" } or { status: "APPROVED", bankDetails: {...} }

        if (res.bankDetails) {
          this.bankData = res.bankDetails; // Show bank details
        }
      },
      error: () => {
        this.bankLoading = false;
        this.accountStatus = null;
      }
    });
}

  
  fetchUpiId(){
    
      this.loading = true;
    this.error = '';

    // this.http.get<any>(`${this.url}/getUpi/${this.accountNumber}`,{ responseType: 'text' })

      // const apiUrl = `http://localhost:8085/NihilentBank/user/updateProfile/${emailID}/${mobileNumber}`;



      // const upiIdUrl = 'http://localhost:8085/NihilentBank/getUpi';
            // const params = new HttpParams()
            //   .set('accountNumber', this.accountNumber)
              // .set('accountNumber', accountNumber);
      
            // this.http.get(apiUrl, { params , responseType: 'text'} ).subscribe({


      const upiIdUrl=`http://localhost:8085/NihilentBank/getUpi/${this.accountNumber}`;
    this.http.get(upiIdUrl,{responseType: 'text'})
      .subscribe({
        next: (response) => {

  
         
         this.upiId=response;
 localStorage.setItem('upiId',response);
          // Optionally update your updateForm with fetched profile
         
        },
  
      });
  }





  // / show QR code
      qrCodeUrl: string | null = null;
      // upiIdname: string = '8210931660@ICICI Bank';
  
     private baseUrl = 'http://localhost:8085/NihilentBank/getQRCode'; // Update if needed
  
   
  
    getQrCode(upiIdname: string): Observable<Blob> {
      
      return this.http.get(`${this.baseUrl}/${upiIdname}`, { responseType: 'blob' });
    }

featchOR(){
    this.getQrCode(this.upiId).subscribe(blob => {
      const reader = new FileReader();
      reader.onload = () => {
        this.qrCodeUrl = reader.result as string; // Base64 URL
      };
      reader.readAsDataURL(blob);
    }, error => {
      console.error('Error loading QR code:', error);
    });
}


  fetchProfile() {
    this.loading = true;
    this.error = '';

    this.http.get<any>(`${this.url}/getCustomer/${this.mobileNumber}`)
      .subscribe({
        next: (data) => {
          this.profile = data;
          this.loading = false;

          // Optionally update your updateForm with fetched profile
          if (data) {
            this.updateForm.patchValue({
              name: data.name,
              email: data.email,
              mobile: data.mobile,
              address: data.address
            });
          }
        },
        error: (err) => {
          this.error = 'Failed to load profile. Please try again later.';
          this.loading = false;
        }
      });
      // this.fetchBankDetails();
  }


requestBankAccountCreation(accountType: string): Observable<any> {
  // Include accountType in the URL path
  const mobile = this.mobileNumber;
  const name = this.name;

  return this.http.post<String>(
    `http://localhost:8085/NihilentBank/bank/request-account/${mobile}/${name}/${accountType}`,
    {} ,{ responseType: 'text' as 'json' }  // empty body
  );
}

requestBankAccount() {
  if (!this.selectedAccountType) {
    alert("Please select an account type!");
    return;
  }

  this.bankLoading = true;

  
  this.requestBankAccountCreation(this.selectedAccountType).subscribe({
    next: () => {
      this.bankLoading = false;

      Swal.fire({
  title: `Account request for ${this.selectedAccountType} Account sent to admin!`,
  icon: "success",
  draggable: true
});
      // alert(`Bank account request for ${this.selectedAccountType} Account sent to admin.`);
         this.getAccountStatus();
    },
    error: () => {
      this.bankLoading = false;
      alert('Error sending request. Try again.');
    }
  });
}


setActiveSection(section: string) {
  this.activeSection = section;
  if (section === 'bankDetails') {
    // const mobileNumber = localStorage.getItem('mobileNumber');
    if (this.mobileNumber || this.accountNumber) {
      this.fetchBankDetails();
      this.fetchUpiId();
      this.featchOR();
    }
  }
}



   fetchBankDetails(): void {

    
    const url = `${this.url}/accountDetails/${this.mobileNumber}`;

    this.http.get<any>(url).subscribe({
      next: (response) => {
        this.bankData = response;

         localStorage.setItem('accountNumber',response.accountNumber);
        console.log('Bank details loaded:', response);
      },
      error: (error) => {
        console.error('Error fetching bank details:', error);
      }
    });

    this.fetchUpiId();
    this.featchOR();
  }


  onUpdate(){
     if (this.updateForm.valid) {
      const emailID = this.updateForm.value.email;
      const mobileNumber = this.updateForm.value.mobile;

      const apiUrl = `http://localhost:8085/NihilentBank/user/updateProfile/${emailID}/${mobileNumber}`;

      this.http.put(apiUrl, null,{ responseType: 'text' }).subscribe({
        next: () => {
          this.successMessage = 'Profile updated successfully!';
          this.errorMessage = '';
          this.snackBar.open(this.successMessage, 'Close', { duration: 3000 });
        },
        error: (err) => {
          this.errorMessage = 'Failed to update profile.';
          this.successMessage = '';
          console.error(err);
          this.snackBar.open(this.errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.errorMessage = 'Please fill all required fields correctly.';
      this.successMessage = '';
    }
  }




// Call when section changes
setBeneficarySection(section: string) {
  this.activeSection = section;
  if (section === 'beneficiaries') {
    this.getBeneficiaryAccounts();
  }
}

// Fetch beneficiaries from backend
getBeneficiaryAccounts() {
  this.http.get<any[]>('http://localhost:8085/NihilentBank/beneficiary/list').subscribe({
    next: data => 
      
      // this.beneficiaryAccounts = data
      
       // Adjust the mapping if necessary
      this.beneficiaryAccounts = data.map(b => ({
        id: b.id,
        accountNumber: b.bankAccount.accountNumber,
        holderName: b.bankAccount.customer.name, // or any other field you prefer
        bankName: b.bankAccount.bankName
      }))
      
      ,
    error: err => console.error('Error fetching beneficiaries', err)
  });
}

// Add beneficiary to backend
addBeneficiary() {
  if (!this.newBeneficiary.bankAccount.accountNumber || !this.newBeneficiary.accountHolderName) return;

  this.http.post('http://localhost:8085/NihilentBank/beneficiary/add', this.newBeneficiary).subscribe({
    next: () => {
      this.addSuccess = true;
      this.getBeneficiaryAccounts();
      // this.newBeneficiary.bankAccount = { accountNumber: '', accountHolderName: '' };
      setTimeout(() => this.addSuccess = false, 3000);
    },
    error: err => {
      console.error('Add failed', err);
      alert('Could not add beneficiary. Please try again.');
    }
  });
}



confirmSaveChanges(id :number): void {
    Swal.fire({
      title: 'Do you want to delete this beneficiary?',
      showDenyButton: true,
      // showCancelButton: true,
      confirmButtonText: 'Yes',
      denyButtonText: `No`
    }).then((result) => {
      if (result.isConfirmed) {
 this.http.delete(`http://localhost:8085/NihilentBank/beneficiary/delete/${id}`,{responseType:'text'}).subscribe({
      next: () => {
        this.beneficiaryAccounts = this.beneficiaryAccounts.filter(b => b.id !== id);
      }
      // error: err => {
      //   console.error('Delete failed', err);
      //   alert('Error deleting beneficiary');
      // }
    });
     
        // this.router.navigate(['/home']);
        Swal.fire('Delete!', '', 'success');
      } else if (result.isDenied) {
        // Swal.fire('Changes are not saved', '', 'info');
      }
    });
  }



deleteBeneficiary(id: number) {

// this.confirmSaveChanges();
  if (confirm('Are you sure you want to delete this beneficiary?')) {
    this.http.delete(`http://localhost:8085/NihilentBank/beneficiary/delete/${id}`,{responseType:'text'}).subscribe({
      next: () => {
        this.beneficiaryAccounts = this.beneficiaryAccounts.filter(b => b.id !== id);
      },
      error: err => {
        console.error('Delete failed', err);
        alert('Error deleting beneficiary');
      }
    });
  }}
   


downloadQrCode() {
  if (!this.qrCodeUrl) return;

  const link = document.createElement('a');
  link.href = this.qrCodeUrl;

  // Set the download attribute with a filename
  link.download = 'upi-qr-code.png';

  // Append to DOM, click, and remove
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}




// selectedAccountType: string | null = null;

selectAccountType(type: string) {
  this.selectedAccountType = type;
}

// requestBankAccount() {
//   if (!this.selectedAccountType) {
//     alert("Please select an account type.");
//     return;
//   }

  // API request or your logic here
  // const payload = {
  //   accountType: this.selectedAccountType
  // };

  

  // Call API to create bank account
  // this.bankService.createAccount(payload).subscribe(...)
}





  


