import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';
import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDivider } from '@angular/material/divider';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListItem, MatNavList } from '@angular/material/list';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-bill-payments',
  standalone: true,
  imports: [MatFormFieldModule,MatLabel,MatOptionModule,MatSelectModule,HttpClientModule,ReactiveFormsModule,FormsModule,CommonModule,
  MatInputModule,MatFormFieldModule,MatSelectModule,MatCardModule,MatIconModule,MatDatepickerModule,MatNativeDateModule
  ,MatRadioModule,MatDivider,MatButtonToggleModule
    ,MatNavList,MatListItem,MatButtonModule,MatTabsModule],
  templateUrl: './bill-payments.component.html',
  styleUrl: './bill-payments.component.css'
})
export class BillPaymentsComponent {



    http=inject(HttpClient);

  // mobileForm:FormGroup;

  billTypes = ['Mobile', 'Electricity', 'DTH'];

  billTypeIcons: Record<string, string> = {
  Mobile: 'smartphone',
  Electricity: 'flash_on',   // lightning bolt icon
  DTH: 'satellite'           // satellite icon
};
  selectedBillType = 'Mobile';
// Plans mapped by operator
operatorPlans: Record<string, { name: string; amount: number }[]> = {
  Airtel: [
    { name: 'Airtel Plan 1 - Talktime ', amount: 99 },
    { name: 'Airtel Plan 2 - Unlimited ', amount: 199 },
    { name: 'Airtel Plan 3 - Data Pack ', amount: 299 },
  ],
  Jio: [
    { name: 'Jio Plan 1 - Talktime ', amount: 89 },
    { name: 'Jio Plan 2 - Unlimited ', amount: 179 },
    { name: 'Jio Plan 3 - Data Pack ', amount: 279 },
  ],
  Vi: [
    { name: 'Vi Plan 1 - Talktime ', amount: 95 },
    { name: 'Vi Plan 2 - Unlimited ', amount: 189 },
    { name: 'Vi Plan 3 - Data Pack ', amount: 289 },
  ],
};


dthOperatorPlans: Record<string, { name: string; amount: number }[]> = {
  'Dish TV': [
    { name: 'Dish TV Royale Sports Kids HSM Hindi per Month', amount: 183 },
    { name: 'Dish TV Restarter Marathi Pack per Month ', amount: 139 },
    { name: 'Dish TV Sports HD per Month ', amount: 219 },
  ],
  'Tata Sky': [
    { name: 'Tata sky Restarter Hindi Pack per Month', amount: 199 },
    { name: 'Tata sky Kids HSM per Month', amount: 179 },
    { name: 'Tata Sky Sports HD per Month ', amount: 279 },
  ]
};


  DthOperatorLogos: Record<string, string> = {
  'Tata Sky': 'Images/Tatasky.png',
  'Dish TV': 'Images/Dth.png',
 
};

availablePlans: { name: string; amount: number }[] = [];


currentOperator: string | null = null;
   successMessage = '';
  errorMessage = '';

ngOnInit() {
  this.mobileForm.get('operator')?.valueChanges.subscribe((operator) => {
    this.currentOperator = operator;
    if (operator && this.operatorPlans[operator]) {
      this.availablePlans = this.operatorPlans[operator];
      this.mobileForm.get('amount')?.reset();
    } else {
      this.availablePlans = [];
    }
  });



 this.dthForm.get('provider')?.valueChanges.subscribe((provider) => {
    this.currentOperator = provider;
    this.availablePlans = this.dthOperatorPlans[provider] || [];
    
    // Clear previous amount if new operator selected
    this.dthForm.get('amount')?.reset();
  });
}



  




  operatorLogos: Record<string, string> = {
  Airtel: 'Images/Airtel.png',
  Jio: 'Images/Jio.png',
  Vi: 'Images/Vi.png',
};
  selectedIndex = 0;  // default to first tab
  mobileForm: FormGroup;
  electricityForm: FormGroup;
  dthForm: FormGroup;


  accountNumber !:number;
  constructor(private fb: FormBuilder) {

     
       const accountNumber= localStorage.getItem("accountNumber");


         this.accountNumber=Number(accountNumber);


    this.mobileForm = this.fb.group({
      mobileNumber: ['', [Validators.required, Validators.pattern(/^(?!([0-9])\1{9})\d{10}$/)]],
      operator: [''],
      amount: ['',Validators.required]
    });

    this.electricityForm = this.fb.group({
      consumerNumber: ['',[Validators.required, Validators.pattern(/^(?!([0-9])\1{9})\d{10}$/)]],
      provider: [''],
      amount: ['',Validators.required]
    });

    this.dthForm = this.fb.group({
      subscriberId: ['',[Validators.required,Validators.pattern(/^(?!([0-9])\1{9})\d{10}$/)]],
      provider: [''],
      amount: ['',Validators.required]
    });
  }

  onPlanSelectedDth(amount: number) {
  this.dthForm.get('amount')?.setValue(amount);
}



  // sync selectedIndex and selectedBillType when tab changes
selectBillType(index: number) {
  this.selectedIndex = index;
  this.selectedBillType = this.billTypes[index];
}

// Also, if selectedBillType changes somewhere else, update selectedIndex accordingly:
setSelectedBillType(type: string) {
  this.selectedBillType = type;
  this.selectedIndex = this.billTypes.indexOf(type);
}




selectBillTypeByName(type: string) {
  this.selectedBillType = type;
}
  submit() {
    if (this.selectedBillType === 'Mobile') {
      console.log(this.mobileForm.value);
    } else if (this.selectedBillType === 'Electricity') {
      console.log(this.electricityForm.value);
    } else if (this.selectedBillType === 'DTH') {
      console.log(this.dthForm.value);
    }
  }



//   onPlanSelected(selectedAmount: number) {
//   console.log('Selected amount:', selectedAmount);
//   this.mobileForm.get('amount')?.setValue(selectedAmount);
// }

onPlanSelected(selectedAmount: number): void {
  const control = this.mobileForm.get('amount');
  if (control) {
    control.setValue(selectedAmount);
    control.markAsTouched(); // optional
    control.markAsDirty(); 
    control.disable();   // optional
  } else {
    console.warn('FormControl "amount" not found');
  }
}




  mobileRecharge(){


    if(this.mobileForm.invalid){
      this.errorMessage="";
      this.successMessage=""
      return;
    }


   const mobileform= this.mobileForm;
     const { mobileNumber,amount,operator} = mobileform.getRawValue();
  
      const params = new HttpParams()
        .set('mobileNumber',mobileNumber )
        .set('amount', amount)
        .set('operator', operator)
        .set('accountNumber', this.accountNumber || '');

      const upiUrl='http://localhost:8085/NihilentBank/bill/mobileRecharge';





      Swal.fire({
        title: 'Transaction Processing...',
        timer: 2000,
        didOpen: () => Swal.showLoading()
      }).then(() => {
        this.http.post(upiUrl, null, { params ,responseType: 'text' }).subscribe({
          next: (response) => {
            this.mobileForm.reset({
             
            });
            this.successMessage = 'Transaction successful.';
            this.errorMessage = '';
            Swal.fire({
              icon: 'success',
              title: 'Transaction Successful',
              text: 'Your payment was processed successfully.',
              confirmButtonColor: '#3085d6'
            });
          },
          error: (error) => {
  
            console.log('Error:', error); 
           let errorMessage = 'Something went wrong!';
  
    try {
      const parsedError = JSON.parse(error.error);
      errorMessage = parsedError.message || errorMessage;
    } catch (e) {
      console.error('Failed to parse error:', e);
    }
  
    this.errorMessage = errorMessage;
    this.successMessage = '';
  
    Swal.fire({
      icon: 'error',
      title: 'Transaction Failed',
      text: this.errorMessage,
      confirmButtonColor: '#d33'
    });
          }
        });
      });
    
    
  }




  
  
  dthRecharge(){


    if(this.dthForm.invalid){
      this.errorMessage="";
      this.successMessage=""
      return;
    }


   const dthForm= this.dthForm;
     const { subscriberId,amount,provider} = dthForm.value;
  
      const params = new HttpParams()
        .set('subscriberId',subscriberId )
        .set('amount', amount)
        .set('provider', provider)
        .set('accountNumber', this.accountNumber || '');

      const upiUrl='http://localhost:8085/NihilentBank/bill/dthRecharge';





      Swal.fire({
        title: 'Transaction Processing...',
        timer: 2000,
        didOpen: () => Swal.showLoading()
      }).then(() => {
        this.http.post(upiUrl, null, { params ,responseType: 'text' }).subscribe({
          next: (response) => {
            this.dthForm.reset({
             
            });
            this.successMessage = 'Transaction successful.';
            this.errorMessage = '';
            Swal.fire({
              icon: 'success',
              title: 'Transaction Successful',
              text: 'Your payment was processed successfully.',
              confirmButtonColor: '#3085d6'
            });
          },
          error: (error) => {
  
            console.log('Error:', error); 
           let errorMessage = 'Something went wrong!';
  
    try {
      const parsedError = JSON.parse(error.error);
      errorMessage = parsedError.message || errorMessage;
    } catch (e) {
      console.error('Failed to parse error:', e);
    }
  
    this.errorMessage = errorMessage;
    this.successMessage = '';
  
    Swal.fire({
      icon: 'error',
      title: 'Transaction Failed',
      text: this.errorMessage,
      confirmButtonColor: '#d33'
    });
          }
        });
      });
    
    
  }




  electricityBill(){


    if(this.electricityForm.invalid){
      this.errorMessage="";
      this.successMessage=""
      return;
    }


   const electricityForm= this.electricityForm;
     const { consumerNumber,amount,provider} = electricityForm.value;
  
      const params = new HttpParams()
        .set('consumerNumber',consumerNumber )
        .set('amount', amount)
        .set('provider', provider)
        .set('accountNumber', this.accountNumber || '');

      const upiUrl='http://localhost:8085/NihilentBank/bill/electricityBill';





      Swal.fire({
        title: 'Transaction Processing...',
        timer: 2000,
        didOpen: () => Swal.showLoading()
      }).then(() => {
        this.http.post(upiUrl, null, { params ,responseType: 'text' }).subscribe({
          next: (response) => {
            this.dthForm.reset({
             
            });
            this.successMessage = 'Transaction successful.';
            this.errorMessage = '';
            Swal.fire({
              icon: 'success',
              title: 'Transaction Successful',
              text: 'Your payment was processed successfully.',
              confirmButtonColor: '#3085d6'
            });
          },
          error: (error) => {
  
            console.log('Error:', error); 
           let errorMessage = 'Something went wrong!';
  
    try {
      const parsedError = JSON.parse(error.error);
      errorMessage = parsedError.message || errorMessage;
    } catch (e) {
      console.error('Failed to parse error:', e);
    }
  
    this.errorMessage = errorMessage;
    this.successMessage = '';
  
    Swal.fire({
      icon: 'error',
      title: 'Transaction Failed',
      text: this.errorMessage,
      confirmButtonColor: '#d33'
    });
          }
        });
      });
    
    
  }

  
  


}


