import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { Transaction } from '../Model/Transaction';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { formatDate } from '@angular/common';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-account-transaction',
  standalone: true,
  imports: [HttpClientModule,FormsModule,CommonModule,MatIconModule,MatDatepickerModule,MatNativeDateModule,MatFormFieldModule,MatInputModule,MatCardModule,MatTableModule,MatPaginatorModule,MatSortModule],
  templateUrl: './account-transaction.component.html',
  styleUrl: './account-transaction.component.css'
})
export class AccountTransactionComponent implements OnInit,AfterViewInit{
 accountNumber: number =0;
  displayedColumns: string[] = [
    'transactionId', 
    'modeOfTransaction', 
    'transactionType', 
    'receivingAccountNumber', 
    'amount', 
    'closingBalance',
    'remark', 
    'transactionTime'
  ];
  
  
  
    http = inject(HttpClient);
  
  transactions: Transaction[] = [];


   
    dataSource = new MatTableDataSource<Transaction>([]);
  
    @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  
    ngOnInit(): void {


      const mobileNumberStr = localStorage.getItem('accountNumber');


    this.accountNumber=Number(mobileNumberStr);
     this.getTransaction();
    }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    
 
  this.dataSource.sortingDataAccessor = (item: any, property: string) => {
    switch (property) {
      case 'transactionTime':
        return new Date(item.transactionTime).getTime();
      case 'amount':
        return Number(item.amount);
      default:
        return item[property] ?? ''; // Return empty string if undefined
    }
  };

  // Optional: Set default sorting
  this.sort.active = 'transactionTime';
  this.sort.direction = 'desc';
  this.sort.sortChange.emit();
  }



applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  applyDateFilter(selectedDate: Date | null): void {
    if (!selectedDate) {
      this.dataSource.data = this.transactions;
      return;
    }

    const dateString = selectedDate.toDateString();

    this.dataSource.data = this.transactions.filter(transaction =>
      new Date(transaction.transactionTime).toDateString() === dateString
    );
  }


  
    getTransaction(){
  
      // debugger;
      this.http.get(`http://localhost:8085/NihilentBank/user/transactionDetail/${this.accountNumber}`).subscribe((res:any)=>{
  
  
  
   this.transactions = res;
        this.dataSource.data = this.transactions;
      })
    }
  



 downloadTransactionsPdf(accountNumber: number, startDate: string, endDate: string): Observable<Blob> {
  const params = {
    startDate: startDate,
    endDate: endDate
  };

  return this.http.get(`http://localhost:8085/NihilentBank/transactionDetail/pdf/${accountNumber}`, {
    params,
    responseType: 'blob'
  });
}



startDate: string = '';
endDate: string = '';

// downloadPdf(): void {
//   this.downloadTransactionsPdf(this.accountNumber, this.startDate, this.endDate)
//     .subscribe(blob => {
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
//       link.download = 'transactions.pdf';
//       link.click();
//       window.URL.revokeObjectURL(url);
//     });
// }

today: Date = new Date();

downloadPdf(): void {

  const formattedStartDate = this.formatDateForApi(this.startDate);
  const formattedEndDate = this.formatDateForApi(this.endDate);

  this.downloadTransactionsPdf(
    this.accountNumber,
    formattedStartDate,
    formattedEndDate
  ).subscribe({

    next: (response: any) => {
      const contentType = response.type;

      // ⛔ If backend returned JSON (error case)
      if (contentType === 'application/json') {
        const reader = new FileReader();

        reader.onload = () => {
          try {
            const errorObj = JSON.parse(reader.result as string);
            Swal.fire('No Data Found', errorObj.message, 'info');
          } catch {
            Swal.fire('Error', 'Unexpected error format', 'error');
          }
        };

        reader.readAsText(response);
        return;
      }

      // ✅ SUCCESS → Download PDF
      const blob = new Blob([response], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);

      // Open in new tab
      window.open(url, '_blank');

      // Trigger download
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.accountNumber}_AccountStatement.pdf`;
      a.click();

      window.URL.revokeObjectURL(url);
    },

    error: (err) => {
      console.error('API Error:', err);
      Swal.fire('Error', 'Transaction Not found in given date range', 'error');
    }
  });
}



private formatDateForApi(date: any): string {
  if (!date) return '';
  if (date instanceof Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // 👈 Convert to yyyy-MM-dd
  }
  return date;
}

}
