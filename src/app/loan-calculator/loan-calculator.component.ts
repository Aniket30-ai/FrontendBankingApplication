import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';


// import { FormsModule } from '@angular/forms';
import { MatSliderModule } from '@angular/material/slider';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-loan-calculator',
  standalone: true,
  imports: [
    
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatSliderModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatToolbarModule,
    RouterModule,
    RouterLink,
    RouterOutlet],
  templateUrl: './loan-calculator.component.html',
  styleUrl: './loan-calculator.component.css'
})
export class LoanCalculatorComponent {
loanAmount: number = 500000;
  interestRate: number = 12;
  tenure: number = 3;

  emi: number = 0;
  totalPayable: number = 0;
  totalInterest: number = 0;

  constructor(private router: Router) {
    this.calculateEMI();
  }

  calculateEMI() {

    if (this.loanAmount <= 0 || this.interestRate <= 0 || this.tenure <= 0) {
    this.emi = 0;
    return;
  }
    const P = this.loanAmount;
    const r = this.interestRate / (12 * 100);
    const n = this.tenure ;

    if (!P || !r || !n) {
      this.emi = 0;
      this.totalPayable = 0;
      this.totalInterest = 0;
      return;
    }

    this.emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    this.totalPayable = this.emi * n;
    this.totalInterest = this.totalPayable - P;
  }

  // Called when user types in loan amount
  onLoanAmountChange(event: any) {


    const value = event.target.value.replace(/[₹,]/g, '');
  const amount = parseFloat(value);
  this.loanAmount = amount > 0 ? amount : 0;
    this.calculateEMI();
  }

  // Format loan amount for display
  formatCurrency(value: number): string {
    return '₹' + value.toLocaleString('en-IN');
  }

  loanTypes = ['Home Loan', 'Education Loan','Personal Loan'];
  selectedLoanType = 'Home Loan';

  // Defaults for Home Loan
  // HomeloanAmount = 2500000;
  // HomeinterestRate = 8.5;
  // hometenure = 20; // in years

  // emi = 0;
  // totalPayable = 0;
  // totalInterest = 0;

  // constructor() {
  //   this.calculateEMI();
  // }

  onLoanTypeChange() {
    // Set different default values for each loan type
    if (this.selectedLoanType === 'Home Loan') {
      this.loanAmount = 2500000;
      this.interestRate = 8.5;
      this.tenure = 20;
    } else if (this.selectedLoanType === 'Education Loan') {
      this.loanAmount = 500000;
      this.interestRate = 9;
      this.tenure = 7;
    }else if (this.selectedLoanType === 'Personal Loan') {
      this.loanAmount = 300000;
      this.interestRate = 15;
      this.tenure = 2;
    }

    this.calculateEMI();
  }



formatLabel(value: number): string {
    if (value >= 10000) {
      return Math.round(value / 10000) + 'k';
    }

    return `${value}`;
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



  
// onLoanAmountChange(value: any): void {
//   const cleaned = parseFloat(value);
//   this.loanAmount = cleaned > 0 ? cleaned : 0;
//   this.calculateEMI();
// }

// calculateEMI(): void {
//   if (this.loanAmount <= 0 || this.interestRate <= 0 || this.tenure <= 0) {
//     this.emiResult = null;
//     return;
//   }
}
