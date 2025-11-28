import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';

import { Router, RouterLink, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-bank-account-request',
  standalone: true,
  imports: [FormsModule,MatPaginator,HttpClientModule,ReactiveFormsModule,CommonModule,RouterModule,RouterLink,
  MatFormFieldModule,MatInputModule,MatButtonModule,MatPaginatorModule,MatCardModule,MatIconModule,MatSelectModule,MatTableModule],
  templateUrl: './bank-account-request.component.html',
  styleUrl: './bank-account-request.component.css'
})
export class BankAccountRequestComponent {







   accountRequest: any[] = [];
     id :number=0;
     constructor(private http: HttpClient,private router: Router) {}
   
     ngOnInit(): void {
       this.fetchAccountRequest();
     }
   
   
     saveConfirmation(id :number): void {
             // ✅ Save logic here

     Swal.fire({
       title: 'Do you want to Approve the Account Request?',
       showDenyButton: true,
       // showCancelButton: true,
       confirmButtonText: 'Yes',
       denyButtonText: `No`
     }).then((result) => {
       if (result.isConfirmed) {
         // ✅ Save logic here

        this.approveAccountRequest(id);
         Swal.fire('Account Request Approved!', '', 'success');

          // this.router.navigate(['/layout/crete_account']);
       } else if (result.isDenied) {
         Swal.fire('Declined Account request', '', 'info');
       }
     });
   }
     fetchAccountRequest() {
       this.http.get<any[]>('http://localhost:8085/NihilentBank/allAccountRequest').subscribe((data) => {
         this.accountRequest = data;
       });
     }
   
     approveAccountRequest(id: number) {
   
   
   
        this.http.put(`http://localhost:8085/NihilentBank/updateAccount/${id}/APPROVED`, {}).subscribe(() => {
   
   
         
         // alert('Loan approved!');
         this.fetchAccountRequest();
                // ✅ Save logic here


       });
       // this.saveConfirmation();
       this.router.navigate(['/layout/crete_account']);
       
     }
   
   
   
   
   
     rejectAccounts(id :number): void {
   
   
       debugger;
     Swal.fire({
       title: 'Do you want to Reject the Account Request?',
       showDenyButton: true,
       // showCancelButton: true,
       confirmButtonText: 'Yes',
       denyButtonText: `No`
     }).then((result) => {
       if (result.isConfirmed) {
         // ✅ Save logic here
   
        this.rejectAccountRequest(id);
         Swal.fire('Account Request Rejected!', '', 'success');
       } else if (result.isDenied) {
         Swal.fire('Declined Account request', '', 'info');
       }
     });
   }
     rejectAccountRequest(id: number) {
       this.http.put(`http://localhost:8085/NihilentBank/updateAccount/${id}/REJECTED`, {}).subscribe(() => {
         //  Swal.fire('Rejected Loan request', '', 'error');
         this.fetchAccountRequest();
       });
     }
   }
   
  

