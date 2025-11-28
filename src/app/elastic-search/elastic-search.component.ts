import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Observable } from 'rxjs';
import { Transaction } from '../Model/Transaction';

@Component({
  selector: 'app-elastic-search',
  standalone: true,
  imports: [HttpClientModule,MatIconModule,FormsModule,CommonModule,MatDatepickerModule,MatNativeDateModule,MatFormFieldModule,MatInputModule,MatCardModule,MatTableModule,MatPaginatorModule,MatSortModule],
  templateUrl: './elastic-search.component.html',
  styleUrl: './elastic-search.component.css'
})
export class ElasticSearchComponent {

displayedColumns: string[] = [
  'transactionId',
  'receivingAccountNumber',
  'senderAccountNumber',
  'amount',
  'remark',
  'transactionTime'
];
http = inject(HttpClient);
  dataSource = new MatTableDataSource<Transaction>();
filterDate: Date | null = null;
    message = '';
query: string = '';
       results: any[] = [];



       private apiUrl = 'http://localhost:3000'; // Your Express server URL

      

       search(query: string): Observable<any> {

        // debugger;
           return this.http.get<any>(`${this.apiUrl}/_search?query=${query}`);
       }


      onSearch() {
    this.search(this.query).subscribe((data: any) => {
      this.results = data;
    });
  }





}
