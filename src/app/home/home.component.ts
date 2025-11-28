import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { BarcodeFormat, Result } from '@zxing/library';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatToolbarModule,MatCardModule,ZXingScannerModule, MatButtonModule,MatIconModule,CommonModule,ReactiveFormsModule,FormsModule,RouterModule,RouterLink,RouterOutlet],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
 
//  const profileName = localStorage.getItem('userName');
 constructor(private http: HttpClient,private router: Router) { }
query: string = '';
       results: any[] = [];



     


       private apiUrl = 'http://localhost:8086/uploads'; // Your Express server URL

      

       search(query: string): Observable<any> {

        debugger;
           return this.http.get<any>(`${this.apiUrl}/_search?query=${query}`);
       }


      onSearch() {
    this.search(this.query).subscribe((data: any) => {
      this.results = data;
    });
  }


quickAccessCards = [
  { title: 'Accounts', icon: 'account_balance', description: 'Open new Account.',route: '/saving-account' },
  { title: 'Transfer Money', icon: 'compare_arrows', description: 'Send money instantly.' },
  { title: 'Pay Bills', icon: 'receipt', description: 'Pay your utilities online.' },
  { title: 'Open Fixed Deposit', icon: 'savings', description: 'Start saving today.' },
  { title: 'Invest in Mutual Funds', icon: 'trending_up', description: 'Grow your wealth smartly.' },
];

offers = [
  { title: 'Credit Card Offer', desc: 'Get 5% cashback on every swipe.' },
  { title: 'Loan Approvals', desc: 'Personal loans approved in 5 minutes.' },
  { title: 'E-Bank Rewards', desc: 'Earn points on every transaction.' },
];

goTo(route?: string) {
  if (route) {
    this.router.navigate([route]);
  } else {
    console.warn('Route is undefined');
  }
}


// selectedFile: File | null = null;
  loading = false;
  response: any = null;
  error: string | null = null;

  // constructor(private http: HttpClient) {}

  // onFileSelected(event: any) {
  //   const file: File = event.target.files[0];
  //   if (file && file.type === 'application/json') {
  //     this.selectedFile = file;
  //     this.response = null;
  //     this.error = null;
  //   } else {
  //     this.error = 'Please select a valid JSON file.';
  //     this.selectedFile = null;
  //   }
  // }

  uploadFile() {
    if (!this.selectedFile) return;

    this.loading = true;
    this.error = null;
    this.response = null;

    const formData = new FormData();
    formData.append('file', this.selectedFile, this.selectedFile.name);

    this.http.post('http://localhost:8086/uploads', formData).subscribe({
      next: (res) => {
        this.loading = false;
        this.response = res;
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error || 'Upload failed.';
      },
    });
  }









  selectedFiles!: File;
  message: string = '';



  onFilesSelected(event: any): void {
    this.selectedFiles = event.target.files[0];
  }


  uploadFiles(): void {
    const formData = new FormData();
    formData.append('file', this.selectedFiles);

    this.http.post('http://localhost:8085/NihilentBank/read', formData, { responseType: 'text'})
      .subscribe({
        next: (response) => {
          this.message = response;
          console.log('Upload successful');
        },
        error: (error) => {
          this.message = 'Error uploading PDF.';
          console.error(error);
        }
      });
  }




























  selectedFile: File | null = null;
  backendUrl = 'http://localhost:5051/Nihilent/read'; // Adjust to your backend



  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  uploadAndDownload(): void {
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    this.http.post(this.backendUrl, formData, {
      responseType: 'blob',
      observe: 'response'
    }).subscribe({
      next: (response: HttpResponse<Blob>) => {
        const blob = new Blob([response.body!], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });

        // Optional: extract filename from Content-Disposition header
        const contentDisposition = response.headers.get('Content-Disposition');
        let filename = 'filtered_invoice.xlsx';
        if (contentDisposition) {
          const matches = contentDisposition.match(/filename="?(.+)"?/);
          if (matches?.[1]) {
            filename = matches[1];
          }
        }

        // Trigger download
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: err => {
        console.error('File download failed:', err);
        alert('Failed to download the Excel file.');
      }
    });
  }




}




    



