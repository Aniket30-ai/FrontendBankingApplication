import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { CustomerRegisterComponent } from './customer-register/customer-register.component';
import { TrnsactionDetilsComponent } from './trnsaction-detils/trnsaction-detils.component';

import { CreateAccountComponent } from './create-account/create-account.component';
import { FundTransferComponent } from './fund-transfer/fund-transfer.component';
import { LinkAccountComponent } from './link-account/link-account.component';
import { UserDashboardComponent } from './Layout/user-dashboard/user-dashboard.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AccountDetailsComponent } from './account-details/account-details.component';
import { ProfileComponent } from './profile/profile.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { AccountTransactionComponent } from './account-transaction/account-transaction.component';
import { OtpVerificationComponent } from './otp-verification/otp-verification.component';
import { LoanComponent } from './loan/loan.component';
import { LoanRequestComponent } from './loan-request/loan-request.component';
import { BeneficaryAccountComponent } from './beneficary-account/beneficary-account.component';
import { LoanCalculatorComponent } from './loan-calculator/loan-calculator.component';
import { ElasticSearchComponent } from './elastic-search/elastic-search.component';
import { CreditCardComponent } from './credit-card/credit-card.component';
import { CreditCardRequestComponent } from './credit-card-request/credit-card-request.component';
import { CheckFunctionComponent } from './check-function/check-function.component';
import { BillPaymentsComponent } from './bill-payments/bill-payments.component';
import { SavingAccountComponent } from './home/saving-account/saving-account.component';
import { MutualFundComponent } from './home/mutual-fund/mutual-fund.component';
import { BankAccountRequestComponent } from './bank-account-request/bank-account-request.component';


export const routes: Routes = [


     {
        "path":'',
        "redirectTo":"home",
        "pathMatch":'full'
    },


   {
    path: 'home',
    component: HomeComponent,

  },



    {
    path: 'saving-account',
    component: SavingAccountComponent,

  },
  {
    path: 'mutual-fund',
    component: MutualFundComponent,

  },
       {
        "path":"LoanCalculator",
        "component":LoanCalculatorComponent
    },{
        "path":"checkFunction",
        "component":CheckFunctionComponent
    }
  ,{
        "path":"login",
        "component":LoginComponent
    },
{
        "path":"otp_verify",
        "component":OtpVerificationComponent
    },

  {
        "path":"register_customer",
        "component":CustomerRegisterComponent
    },
       {
        "path":"profile",
        "component":ProfileComponent
    } 

    ,{
          "path":"layout",
        "component":UserDashboardComponent,

        children:[

    {
        "path":"register_customer",
        "component":CustomerRegisterComponent
    },
    {
        "path":"transaction",
        "component":TrnsactionDetilsComponent
    },
      
    

      {
        "path":"link_account",
        "component":LinkAccountComponent
    },
    {
        "path":"crete_account",
        "component":CreateAccountComponent
    },
   
    {
        "path":"fund_transfer",
        "component":FundTransferComponent
    }
   ,
   {
        "path":"credit_card",
        "component":CreditCardComponent
    }  ,
   {
        "path":"credit_cardRequest",
        "component":CreditCardRequestComponent
    }
   ,
    {
        "path":"AccountDetails",
        "component":AccountDetailsComponent
    },

  {
        "path":"AccountTransaction",
        "component":AccountTransactionComponent
    },
  
     {
        "path":"dashboard",
        "component":DashboardComponent
    },
      {
        "path":"user_profile",
        "component":UserProfileComponent
    },
      {
        "path":"apply_Loan",
        "component":LoanComponent
    }
   ,
    {
        "path":"bill_payment",
        "component":BillPaymentsComponent
    },
      {
        "path":"loan_request",
        "component":LoanRequestComponent
    }  ,
     {
        "path":"bank_request",
        "component":BankAccountRequestComponent
    } ,
      {
        "path":"elastic_Search",
        "component":ElasticSearchComponent
    } 
   
   
        ]
    }
    

];
