import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatIconModule,CommonModule,ReactiveFormsModule,FormsModule,RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
 profileName = 'Aniket Dhakate'; 
// const userData = localStorage.getItem('user');
// if (userData) {
//   const user = JSON.parse(userData); // user is now an object
//   console.log(user.name);
// }

    
  router =inject(Router);
    transactions = [
    { date: '2025-06-30', description: 'Salary Deposit', amount: 3500 },
    { date: '2025-06-28', description: 'Electricity Bill', amount: -120 },
    { date: '2025-06-25', description: 'Grocery Store', amount: -95.5 },
    { date: '2025-06-20', description: 'Movie Tickets', amount: -30 },
    { date: '2025-06-15', description: 'Stock Dividend', amount: 200 },
  ];
    
  

  
  // login(){
  //   localStorage.getItem(userName)
  // }


  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token'); // or sessionStorage.clear()
    }

    // Redirect to login
    this.router.navigate(['/login']);
  }
}
