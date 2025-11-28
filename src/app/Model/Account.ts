import { Customer } from "./Customer";

export class Account{
    accountNumber!: number;
  bankName!: string;
  ifscCode!: string;
  accountType!: string;
  balance!: number;
  panCard!: string;
  accountStatus!: string;
  customerDto!: Customer;
}