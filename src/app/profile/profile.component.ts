import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HttpClientModule,CommonModule,MatCardModule,MatProgressSpinnerModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{

  http = inject(HttpClient);

  profile: any = null;
  loading = false;
  error = '';

  ngOnInit() {
    this.fetchProfile();
  }

  fetchProfile() {
    this.loading = true;
    this.error = '';

    this.http.get<any>('http://localhost:8085/NihilentBank/user/getCustomer/9823651491')  // <-- your GET API URL
      .subscribe({
        next: (data) => {
          this.profile = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load profile. Please try again later.';
          this.loading = false;
        }
      });
  }




}
