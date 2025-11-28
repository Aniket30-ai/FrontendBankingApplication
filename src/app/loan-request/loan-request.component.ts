import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink, RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-loan-request',
  standalone: true,
  imports: [FormsModule,MatPaginator,HttpClientModule,ReactiveFormsModule,CommonModule,RouterModule,RouterLink,
MatFormFieldModule,MatInputModule,MatButtonModule,MatPaginatorModule,MatCardModule,MatIconModule,MatSelectModule,MatTableModule],
  templateUrl: './loan-request.component.html',
  styleUrl: './loan-request.component.css'
})
export class LoanRequestComponent implements OnInit {
loanRequests: any[] = [];
  id :number=0;
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchLoans();
  }


  saveConfirmation(id :number): void {
  Swal.fire({
    title: 'Do you want to Approve the Loan?',
    showDenyButton: true,
    // showCancelButton: true,
    confirmButtonText: 'Yes',
    denyButtonText: `No`
  }).then((result) => {
    if (result.isConfirmed) {
      // ✅ Save logic here

     this.approveLoan(id);
      Swal.fire('Loan Request Approved!', '', 'success');
    } else if (result.isDenied) {
      Swal.fire('Declined Loan request', '', 'info');
    }
  });
}
  fetchLoans() {
    this.http.get<any[]>('http://localhost:8085/NihilentBank/all').subscribe((data) => {
      this.loanRequests = data;
    });
  }

  approveLoan(id: number) {



     this.http.put(`http://localhost:8085/NihilentBank/update/${id}/APPROVED`, {}).subscribe(() => {


      
      // alert('Loan approved!');
      this.fetchLoans();
    });
    // this.saveConfirmation();
    
  }





  rejectLoans(id :number): void {


    debugger;
  Swal.fire({
    title: 'Do you want to Reject the Loan?',
    showDenyButton: true,
    // showCancelButton: true,
    confirmButtonText: 'Yes',
    denyButtonText: `No`
  }).then((result) => {
    if (result.isConfirmed) {
      // ✅ Save logic here

     this.rejectLoan(id);
      Swal.fire('Loan Request Rejected!', '', 'success');
    } else if (result.isDenied) {
      Swal.fire('Declined Loan request', '', 'info');
    }
  });
}
  rejectLoan(id: number) {
    this.http.put(`http://localhost:8085/NihilentBank/update/${id}/REJECTED`, {}).subscribe(() => {
      //  Swal.fire('Rejected Loan request', '', 'error');
      this.fetchLoans();
    });
  }
}
