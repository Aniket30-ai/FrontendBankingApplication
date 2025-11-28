import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { AccountDetails } from '../Model/AccountDetails';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
  selector: 'app-account-details',
  standalone: true,
  imports: [HttpClientModule,CommonModule,MatDatepickerModule,MatNativeDateModule,MatFormFieldModule,MatInputModule,MatCardModule,MatTableModule,MatPaginatorModule,MatSortModule],
  templateUrl: './account-details.component.html',
  styleUrl: './account-details.component.css'
})
export class AccountDetailsComponent implements OnInit,AfterViewInit{


  // Banking application
displayedColumns: string[] = [
  'accountNumber',
  'bankName',
  'ifscCode',
  'accountType',
  'balance',
  'panCard',
  'openingDate',
  'emailId',
  'address',
  'mobileNumber'
];
  
    http = inject(HttpClient);
  
  accountDetails: AccountDetails[] = [];
// this.dataSource.data = this.accountDetails;

   dataSource = new MatTableDataSource<AccountDetails>([]);
  
    @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
    ngOnInit() {
      this.getTransaction();

      // Custom filter only for account number
  this.dataSource.filterPredicate = (data: AccountDetails, filter: string): boolean => {
    return data.accountNumber?.toString().toLowerCase().includes(filter.trim().toLowerCase());
  };
    }
  
    ngAfterViewInit() {
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      
   
    this.dataSource.sortingDataAccessor = (item: any, property: string) => {
      switch (property) {
        case 'openingDate':
          return new Date(item.openingDate).getTime();
        case 'amount':
          return Number(item.amount);
        default:
          return item[property] ?? ''; // Return empty string if undefined
      }
    };
  
    // Optional: Set default sorting
    this.sort.active = 'openingDate';
    this.sort.direction = 'desc';
    this.sort.sortChange.emit();
    }
  
  
  
  applyFilter(event: Event) {
     const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();;
    }
  
    applyDateFilter(selectedDate: Date | null): void {
      if (!selectedDate) {
        this.dataSource.data = this.accountDetails;
        return;
      }
  
      const dateString = selectedDate.toDateString();
  
      this.dataSource.data = this.accountDetails.filter(accountDetails =>
        new Date(accountDetails.openingDate).toDateString() === dateString
      );
    }
  
  
  
  
 
  
    getTransaction() {
      this.http.get("http://localhost:8085/NihilentBank/admin/allAccountDetails").subscribe({
        next: (res:any) => {
          this.accountDetails = res;
          this.dataSource.data = this.accountDetails;
        },
        error: () => {
          console.error("❌ Failed to load transaction data.");
        }
      });
    }
  
  
}
