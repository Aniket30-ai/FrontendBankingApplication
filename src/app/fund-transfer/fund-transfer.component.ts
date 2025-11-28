import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';



// import { BarcodeFormat } from '@zxing/library';
import jsQR from 'jsqr';

import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import Swal from 'sweetalert2';
import { MatListItem, MatNavList } from '@angular/material/list';
import { MatRadioModule } from '@angular/material/radio';
import { MatDivider } from '@angular/material/divider';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { BarcodeFormat, Result } from '@zxing/library';
import { Observable } from 'rxjs/internal/Observable';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
@Component({
  selector: 'app-fund-transfer',
  standalone: true,
  imports: [HttpClientModule,ReactiveFormsModule,FormsModule,CommonModule,ZXingScannerModule,
MatInputModule,MatFormFieldModule,MatSelectModule,MatCardModule,MatIconModule,MatDatepickerModule,MatNativeDateModule
,MatRadioModule,MatDivider,MatButtonToggleModule
  ,MatNavList,MatListItem,MatButtonModule
  ],
  templateUrl: './fund-transfer.component.html',
  styleUrl: './fund-transfer.component.css'
})
export class FundTransferComponent implements OnInit{
 transactionForm: FormGroup;
  upiForm: FormGroup;

  successMessage = '';
  errorMessage = '';

  qrCodePreview: string | null = null;
  digitalBankId: string | null = null;
  customerName: string | null = null;
transactionReceipt: any = null;

  beneficiaryAccounts: Array<{ accountNumber: string; holderName: string }> = [];

  selectedPaymentMode: 'NEFT'|'RTGS'|'FAST'| 'UPI' = 'NEFT';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    const accountNumber = localStorage.getItem('accountNumber') || '';


  const senderUpiID=  localStorage.getItem('upiId');

    this.transactionForm = this.fb.group({
      bankName: [''],
       modeOfTransaction: ['', Validators.required],
      // modeOfTransaction: ['NEFT', Validators.required],
      receivingAccountNumber: [''],
      amount: ['', [Validators.required, Validators.min(1)]],
      senderAccountNumber: [{ value: accountNumber, disabled: true }, Validators.required],
      remark: [''],
      upiPaymentOption: ['direct'],
      upiId: [''],
      senderUpiId: [''],
      reciverUpiId: [''],
    });

    this.upiForm = this.fb.group({
      upiPaymentOption: ['upload', Validators.required],
      senderUpiId: [{ value: senderUpiID, disabled: true }, Validators.required],
      reciverUpiId: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1),Validators.max(100000)]],
       receiverName: ['', Validators.required],  // add this
      remark: ['']
    });
  }
balance?: number;
  // errorMessage?: string;
  accountNumber: string = '';
   private baseUrl = 'http://localhost:8085/NihilentBank/user/getBalance';
  ngOnInit(): void {



     const storedAcc = localStorage.getItem('accountNumber');

    if (storedAcc) {
      this.accountNumber = storedAcc;
      console.log('Account number found:', this.accountNumber); // check if value is correct
      this.getBalance();
    } else {
      this.errorMessage = 'Account number not found in local storage.';
      console.warn('Account number not found in localStorage');
    }
  }

  getBalance(): void {
    if (!this.accountNumber) {
      this.errorMessage = 'Invalid account number';
      return;
    }

    this.http.get<number>(`${this.baseUrl}/${this.accountNumber}`).subscribe({
      next: (response) => {
        console.log('Balance response:', response);
        this.balance = response;
      },
      error: (error) => {
        console.error('Error fetching balance:', error);
        this.errorMessage = 'Unable to fetch balance. Please try again later.';
      }
    });
  
    //  this.getBalance();
    this.loadBeneficiaries();

    // Optional: Subscribe to modeOfTransaction changes to update selectedPaymentMode
    this.transactionForm.get('modeOfTransaction')?.valueChanges.subscribe(value => {
      this.selectedPaymentMode = value;
    });

    this.onTransactionModeChange();

   
  }

  loadBeneficiaries() {
    this.http.get<any[]>('http://localhost:8085/NihilentBank/beneficiary/list').subscribe({
      next: (data) => {
        this.beneficiaryAccounts = data.map(b => ({
          accountNumber: b.bankAccount.accountNumber,
          holderName: b.bankAccount.customer?.name || 'Unknown'
        }));
      },
      error: (err) => {
        console.error('Failed to load beneficiaries', err);
      }
    });
  }

  onSubmit(): void {
    if (!this.transactionForm.valid) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    const formData = this.transactionForm.getRawValue();

    // Prepare API endpoint
    const url = 'http://localhost:8085/NihilentBank/user/fundTransfer';

    Swal.fire({
      title: 'Transaction Processing...',
      timer: 2000,
      didOpen: () => Swal.showLoading()
    }).then(() => {
      this.http.post(url, formData, { responseType: 'text' }).subscribe({
        next: (response) => {

          const transactionId=response;
          this.transactionForm.reset({
            modeOfTransaction: 'NEFT',
            senderAccountNumber: formData.senderAccountNumber // keep sender account
          });
          this.successMessage = 'Transaction successful.';
          this.errorMessage = '';
          Swal.fire({
            icon: 'success',
            title: 'Transaction Successful',
            text: 'Your payment was processed successfully.',
            confirmButtonColor: '#3085d6'
          }).then(() => {
          // Now show receipt modal after success modal is closed
          const receipt = {
            transactionId: transactionId,
            dateTime: new Date(),
            modeOfTransaction: formData.modeOfTransaction,
            // senderName: 'Your Name', // ideally fetch from user profile
            senderAccountNumber:formData.senderAccountNumber,
            receiverName: formData.receivingAccountNumber.name
             || 'Receiver',
            receiverAccountNumber: formData.receivingAccountNumber,
            amount: formData.amount,
            remark: formData.remark
          };
          this.showTransactionReceipt(receipt);
        });
        },
        error: (error) => {
          this.errorMessage = error?.error?.message || 'Transaction failed due to insufficient balance.';
          this.successMessage = '';
          Swal.fire({
            icon: 'error',
            title: 'Transaction Failed',
            text: this.errorMessage,
            confirmButtonColor: '#d33'
          });
        }
      });
    });
  }

  onQrCodeUpload(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.qrCodePreview = reader.result as string;

      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          this.errorMessage = 'Canvas not supported.';
          return;
        }

        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

        const code = jsQR(imageData.data, imageData.width, imageData.height);
        if (code) {
          this.errorMessage = '';
          this.parseUpiUrl(code.data);
        } else {
          this.errorMessage = 'Unable to decode QR code!';
        }
      };
      image.src = this.qrCodePreview;
    };
    reader.readAsDataURL(file);
  }

  parseUpiUrl(upiUrl: string) {
    try {
      // Replace "upi://" with "http://" to parse with URL constructor
      const urlString = upiUrl.replace('upi://', 'http://');
      const url = new URL(urlString);
      const params = new URLSearchParams(url.search);

      this.digitalBankId = params.get('pa');
      this.customerName = params.get('pn');

      if (this.digitalBankId) {
        localStorage.setItem('reciverUpiId', this.digitalBankId);
      }

      // Update form controls
      this.transactionForm.patchValue({
        reciverUpiId: this.digitalBankId,
        receiverName: this.customerName
      });
      this.upiForm.patchValue({
        reciverUpiId: this.digitalBankId,
        receiverName: this.customerName
      });
    } catch (e) {
      this.errorMessage = 'Invalid UPI URL in QR code.';
      console.error('Invalid UPI URL:', e);
    }
  }

showTransactionReceipt(receipt: any) {
  Swal.fire({
    title: '<h4 class="mb-3 text-white">Transaction Receipt</h4>',
    html: `
      <div class="text-start px-3 py-2 text-white">
        <p><i class="material-icons me-2">receipt</i><strong>Transaction ID:</strong> ${receipt.transactionId}</p>
        <p><i class="material-icons me-2">schedule</i><strong>Date & Time:</strong> ${new Date(receipt.dateTime).toLocaleString()}</p>
        <p><i class="material-icons me-2">payment</i><strong>Payment Mode:</strong> ${receipt.modeOfTransaction}</p>
   
        <p><i class="material-icons me-2">person</i><strong>Paid To:</strong> ${receipt.receiverName} (${receipt.receiverAccountNumber || receipt.receiverUpiId})</p>
        <p><i class="material-icons me-2">currency_rupee</i><strong>Amount:</strong> ₹${Number(receipt.amount).toFixed(2)}</p>
        <p><i class="material-icons me-2">note</i><strong>Remark:</strong> ${receipt.remark || 'N/A'}</p>

        <div class="mt-4 p-3 bg-white text-success fw-bold d-flex align-items-center rounded">
          <i class="material-icons me-2">check_circle</i> Transaction Successful
        </div>
      </div>
    `,
    background: '#df7534ff', // Bootstrap green
    showCloseButton: true,
    // confirmButtonText: 'Close',
     showConfirmButton: false, 
    customClass: {
      popup: 'swal2-popup-custom',
    },
    width: '600px'
  });
}




  onUpiSubmit(): void {
  if (this.upiForm.invalid) {
    this.errorMessage = 'Please fill all required fields.';
    this.successMessage = '';
    return;
  }
  
  const upiFormData = this.upiForm.getRawValue();
  const { senderUpiId, reciverUpiId, amount, remark, receiverName } = upiFormData;

  const params = new HttpParams()
    .set('senderUpiId', senderUpiId)
    .set('reciverUpiId', reciverUpiId)
    .set('amount', amount)
    .set('remark', remark || '');

  const upiUrl = 'http://localhost:8085/NihilentBank/upiTransfer';

  Swal.fire({
    title: 'Transaction Processing...',
    timer: 2000,
    didOpen: () => Swal.showLoading()
  }).then(() => {
    this.http.post(upiUrl, null, { params, responseType: 'text' }).subscribe({
      next: (response) => {
        // Reset UPI form, NOT transactionForm
       
        const transactionId=response;
        this.upiForm.reset({
          senderUpiId: senderUpiId // keep sender UPI id if needed
        });

        this.successMessage = 'Transaction successful.';
        this.errorMessage = '';

        // Show success message modal first
        Swal.fire({
          icon: 'success',
          title: 'Transaction Successful',
          text: 'Your payment was processed successfully.',
          confirmButtonColor: '#3085d6'
        }).then(() => {
          // Now show receipt modal after success modal is closed
          const receipt = {
            transactionId: transactionId,
            dateTime: new Date(),
            modeOfTransaction: 'UPI',
            // senderName: 'Your Name', // ideally fetch from user profile
            senderAccountNumber: senderUpiId,
            receiverName: receiverName || 'Receiver',
            receiverAccountNumber: reciverUpiId,
            amount: amount,
            remark: remark
          };
          this.showTransactionReceipt(receipt);
        });
      },
      error: (error) => {
        console.log('Error:', error);
        let errorMessage = 'Something went wrong!';
        try {
          const parsedError = JSON.parse(error.error);
          errorMessage = parsedError.message || errorMessage;
        } catch (e) {
          console.error('Failed to parse error:', e);
        }
        this.errorMessage = errorMessage;
        this.successMessage = '';

        Swal.fire({
          icon: 'error',
          title: 'Transaction Failed',
          text: this.errorMessage,
          confirmButtonColor: '#d33'
        });
      }
    });
  });
}



  onTransactionModeChange(): void {
  const mode = this.transactionForm.get('modeOfTransaction')?.value;
  const amountControl = this.transactionForm.get('amount');

  if (!amountControl) return;

  // Clear validators first
  amountControl.clearValidators();

  if (mode === 'FAST') {
    amountControl.setValidators([Validators.required, Validators.max(10000)]);
  } else if (mode === 'NEFT') {
    amountControl.setValidators([Validators.required, Validators.max(200000)]);
  } else if (mode === 'RTGS') {
    amountControl.setValidators([Validators.required, Validators.min(200001),Validators.max(10000000) ]);
  } else if (mode === 'UPI') {
    amountControl.setValidators([Validators.required, Validators.max(100000) ]); // Set your UPI limit if needed
  }

  amountControl.updateValueAndValidity();
}









 qrResult: string | null = null;
  hasDevices = false;
  hasPermission = false;

  selectedDevice: MediaDeviceInfo | undefined;
  availableDevices: MediaDeviceInfo[] = [];

  formatsEnabled: BarcodeFormat[] = [BarcodeFormat.QR_CODE]; // ✅ Correct format

  showScanner: boolean = true;

  // onCodeResult(resultString: string) {
  //   this.qrResult = resultString;
  // }

  onCamerasFound(devices: MediaDeviceInfo[]) {
    this.hasDevices = devices && devices.length > 0;
    this.availableDevices = devices;
    if (devices.length > 0) {
      this.selectedDevice = devices[0];
    }
  }

  onPermissionResponse(permission: boolean) {
    this.hasPermission = permission;
  }

  qrScanned = false;
onScanSuccess(result: string): void {
  this.qrResult = result;
  this.qrScanned = true;          // Flag to show form and hide scanner
  this.showScanner = false;       // Hide scanner UI (if used elsewhere)

  // ✅ Extract UPI ID and Name from scanned QR content
  const upiIdMatch = result.match(/[?&]pa=([^&]+)/);
  const nameMatch = result.match(/[?&]pn=([^&]+)/);

  const upiId = upiIdMatch ? decodeURIComponent(upiIdMatch[1]) : '';
  const name = nameMatch ? decodeURIComponent(nameMatch[1]) : '';

  if (upiId) {
    // ✅ Fill form with scanned values
    this.upiForm.patchValue({
      reciverUpiId: upiId,
      receiverName: name || 'UPI Receiver'
    });

    this.errorMessage = ''; // Clear any previous error
  } else {
    // ❌ Invalid QR (no UPI ID found)
    this.errorMessage = 'Scanned QR code does not contain a valid UPI ID.';
    this.qrScanned = false; // Keep scanner visible if invalid
  }
}




//   onScanSuccess(qrData: string): void {
//   if (!this.qrScanned) {
//     this.qrScanned = true; // Hide scanner
//     this.upiForm.patchValue({
//       reciverUpiId: qrData
//     });
//     console.log('Scanned QR Code:', qrData);
//   }
// }




//  accountNumber!: number;
//   balance?: number;
  // errorMessage?: string;
  // getBalance() {
  //   if (!this.accountNumber) {
  //     this.errorMessage = 'Please enter a valid account number.';
  //     return;
  //   }

  //   this.http.get<number>(`${this.baseUrl}/${45872021}`).subscribe({
  //     next: (response) => {
  //       this.balance = response;
  //       // this.errorMessage = undefined;
  //     },
  //     error: (error) => {
  //       console.error('Error fetching balance:', error);
  //       this.errorMessage = 'Unable to fetch balance. Please check the account number.';
  //       this.balance = undefined;
  //     }
  //   });
  // }
}
































