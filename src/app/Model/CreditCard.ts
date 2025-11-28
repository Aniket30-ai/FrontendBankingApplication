export class CreditCardRequest {
  id?: number;
  userId: string | undefined;
  status?: string;
  
  cardExpiry?: string;
  cardHolder: string | undefined;
  cardNumber: string | undefined;
  expiry: string | undefined;
  cvv: string | undefined;
  bankName: string | undefined;
}


