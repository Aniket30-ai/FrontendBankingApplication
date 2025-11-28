import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink, RouterModule } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';
import {MatSliderModule} from '@angular/material/slider';
import Swal from 'sweetalert2';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatListModule } from '@angular/material/list';
declare var bootstrap: any;
// import  '~bootstrap/dist/css/bootstrap.min.css';
// import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatStepperModule } from '@angular/material/stepper';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
// import bootstrap from '../../main.server';
// import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-loan',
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
    MatPaginatorModule,
    MatSortModule,
    MatIconModule,
    MatSelectModule,MatTableModule,],
  templateUrl: './loan.component.html',
  styleUrl: './loan.component.css'
})
export class LoanComponent implements OnInit {
 loanForm!: FormGroup;
  loanTypes: string[] = ['HOME', 'PERSONAL', 'EDUCATION'];
  loans: any[] = [];
  interestRate: number = 0;
  calculatedEMI: number = 0;
   accountNumber: number =0;
    //  totalAmount: number = 100;
    loanTenure:number=10;
totalAmount = this.calculatedEMI * this.loanTenure;
  // Track which section is active: 'applyLoan' or 'loanApplications'
  activeSection: string = 'applyLoan';

  constructor(private fb: FormBuilder, private http: HttpClient) {
   const accountNumberStr = localStorage.getItem('accountNumber');


    this.accountNumber=Number(accountNumberStr);
  }
displayedColumns: string[] = [
  'loanId',
  'status',
  'loanType',
  'loanAmount',
  'emiAmount',
  'view',
  // 'interestRate',
  // 'tenureMonths',
  // 'applicationDate'
];


// declare var bootstrap: any;  // for Bootstrap 5

// selectedLoan: any = null;

// selectLoan(loan: any) {
//   this.selectedLoan = loan;
// }

openModal() {
  const modalElement = document.getElementById('loanModal');
  if (modalElement) {
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
  }
}

  ngOnInit(): void {


    // senderAccountNumber: [{ value: accountNumber, disabled: true }, Validators.required],
  const accountNumber = localStorage.getItem('accountNumber');
      // const accountNumber = localStorage.getItem('accountNumber');
    this.loanForm = this.fb.group({
  applicantName: ['', Validators.required],
  bankAccount: this.fb.group({
    accountNumber: [{ value: accountNumber, disabled: true }, Validators.required]
  }),
  loanType: ['', Validators.required],
  loanAmount: [null, [Validators.required, Validators.min(1000)]],
  tenureMonths: [null, [Validators.required, Validators.min(1)]],
});

    // Recalculate EMI and interest on loanType, loanAmount, or tenureMonths changes
    this.loanForm.get('loanType')?.valueChanges.subscribe(() => this.onLoanTypeOrTenureChange());
    this.loanForm.get('loanAmount')?.valueChanges.subscribe(() => this.onLoanTypeOrTenureChange());
    this.loanForm.get('tenureMonths')?.valueChanges.subscribe(() => this.onLoanTypeOrTenureChange());

    // When account number changes, clear loans unless viewing loan applications
    this.loanForm.get('accountNumber')?.valueChanges.subscribe(value => {
      if (value && this.activeSection === 'loanApplications') {
        this.getLoanApplications();
      } else {
        this.loans = [];
      }
    });

    // this.getLoanApplications();
  }

  // @ViewChild(MatPaginator) paginator!: MatPaginator;
  // @ViewChild(MatSort) sort!: MatSort;
@ViewChild(MatPaginator) set paginatorSetter(paginator: MatPaginator) {
  if (paginator) {
    this.dataSource.paginator = paginator;
  }
}

@ViewChild(MatSort) set sortSetter(sort: MatSort) {
  if (sort) {
    this.dataSource.sort = sort;
  }
}
dataSource = new MatTableDataSource<any>();
  // ngAfterViewInit(): void {
  //   this.dataSource.paginator = this.paginator;
  //   this.dataSource.sort = this.sort;
  // }

  setActiveSection(section: string): void {
    this.activeSection = section;
    if (section === 'loanApplications') {
      this.getLoanApplications();
    }
  }




  onLoanTypeOrTenureChange(): void {
    const type = this.loanForm.value.loanType;
    const amount = this.loanForm.value.loanAmount;
    const tenure = this.loanForm.value.tenureMonths;

    if (type && amount && tenure) {
      this.interestRate = this.getInterestRate(type, tenure);
      this.calculatedEMI = this.calculateEMI(amount, this.interestRate, tenure);
    } else {
      this.interestRate = 0;
      this.calculatedEMI = 0;
    }
  }

  getInterestRate(type: string, tenure: number): number {
    switch (type) {
      case 'HOME':
        return tenure > 240 ? 8.25 : 7.75;
      case 'PERSONAL':
        return 12.0;
      case 'EDUCATION':
        return 9.5;
      default:
        return 10.0;
    }
  }

  calculateEMI(amount: number, rate: number, tenure: number): number {
    const monthlyRate = rate / (12 * 100);
    if (monthlyRate === 0) return amount / tenure;
    return +(amount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
           (Math.pow(1 + monthlyRate, tenure) - 1);
  }
getTotalAmount(): number {
  return this.dataSource.filteredData
    .map(loan => loan.loanAmount)
    .reduce((sum, current) => sum + current, 0);
}

 calculateTotalAmount(): number {
  const emi = this.calculatedEMI || 0;
  const tenure = this.loanForm.get('tenureMonths')?.value || 0;
  return emi * tenure;
}



  
  applyLoan(): void {

    debugger;
    if (this.loanForm.invalid) {
      Swal.fire('Incomplete form', 'Please fill all fields correctly.', 'warning');
      return;
    }

    Swal.fire({
      title: 'Submit Loan Application?',
      showDenyButton: true,
      confirmButtonText: 'Submit',
      denyButtonText: `Cancel`
    }).then(result => {
      if (result.isConfirmed) {
        const payload = {
          ...this.loanForm.value,
          ...this.loanForm.getRawValue(),
          interestRate: this.interestRate,
          
          accountNumber: this.accountNumber,
          emiAmount: this.calculatedEMI,
        //  totalAmount:this.calculateTotalAmount,
          applicationDate: new Date().toISOString().split('T')[0],
          status: 'PENDING'
        };
// const formData=
        this.http.post('http://localhost:8085/NihilentBank/applyLoan', payload,{responseType:'text'}).subscribe({
          next: () => {
            Swal.fire('Submitted!', 'Your application is under review.', 'success');
            this.loanForm.reset();
            this.interestRate = 0;
            this.calculatedEMI = 0;
            this.accountNumber=this.accountNumber;
            this.loans = [];
            this.activeSection = 'loanApplications';
            this.getLoanApplications();
          },
          error: () => Swal.fire('Error', 'Failed to apply for loan.', 'error')
        });
      }
    });
  }


selectedLoan: any = null;
  selectLoan(loan: any) {
  this.selectedLoan = loan;
}

  // getLoanApplications(): void {
    

  //   this.http.get<any[]>(`http://localhost:8085/NihilentBank/user/${this.accountNumber}`).subscribe({
  //     next: (res) => this.loans = res,
  //     error: () => {
  //       this.loans = [];
  //       Swal.fire('Error', 'Failed to load loan data.', 'error');
  //     }
  //   });
  // }



  getLoanApplications(): void {
  // Optional: Show loading indicator (if needed)

  this.http.get<any[]>(`http://localhost:8085/NihilentBank/user/${this.accountNumber}`).subscribe({
    next: (res) => {
      if (res && res.length > 0) {
        this.loans = res;
        this.dataSource.data = res; // Update MatTableDataSource
      } else {
        this.loans = [];
        this.dataSource.data = [];
        Swal.fire('No Loans', 'You have not applied for any loans yet.', 'info');
      }
    },
    error: (err) => {
      this.loans = [];
      this.dataSource.data = [];
      console.error('Error fetching loans:', err);
      Swal.fire('Error', 'Failed to load loan data from server.', 'error');
    }
  });
}

}
