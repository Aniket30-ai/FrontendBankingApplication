import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { Transaction } from '../Model/Transaction';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-trnsaction-detils',
  standalone: true,
  imports: [HttpClientModule,MatIconModule,FormsModule,CommonModule,MatDatepickerModule,MatNativeDateModule,MatFormFieldModule,MatInputModule,MatCardModule,MatTableModule,MatPaginatorModule,MatSortModule],
  templateUrl: './trnsaction-detils.component.html',
  styleUrl: './trnsaction-detils.component.css'
})
export class TrnsactionDetilsComponent  implements OnInit,AfterViewInit {

  displayedColumns: string[] = [
    'transactionId',
    'modeOfTransaction',
    'senderAccountNumber',
    'receivingAccountNumber',
    'amount',
    'remark',
    'transactionTime'
  ];

   selectedFile?: File;
  message = '';


  http = inject(HttpClient);
  transactions: Transaction[] = [];
  dataSource = new MatTableDataSource<Transaction>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
@ViewChild(MatSort) sort!: MatSort;
  ngOnInit() {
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




  getTransaction() {
    this.http.get<Transaction[]>("http://localhost:8085/NihilentBank/admin/transactionDetails").subscribe({
      next: (res) => {
        this.transactions = res;
        this.dataSource.data = this.transactions;
      },
      error: () => {
        console.error("❌ Failed to load transaction data.");
      }
    });
  }

 onFileSelected(event: any) {
    this.selectedFile = event.target.files[0] ?? null;
  }


   onUpload(event: Event) {

    debugger;
    event.preventDefault();
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('file', this.selectedFile, this.selectedFile.name);

    this.http.post<{message?: string, error?: string}>('http://localhost:8085/NihilentBank/txns/upload', formData)
      .subscribe({
        next: res => this.message = res.message ?? '',
        error: err => this.message = err.error?.error || 'Upload failed'
      });
  }

downloadFailedTransactions() {
  this.http.get('http://localhost:8085/NihilentBank/api/failed-transactions', { responseType: 'blob' }).subscribe({
    next: (blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'failed_transactions.csv';
      a.click();
      window.URL.revokeObjectURL(url);
    },
    error: (err) => {
      console.error('Failed to download file', err);
      alert('Failed to download failed transactions file.');
    }
  });
}



  
}
