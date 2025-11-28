import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, inject, NgZone, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';
import Swal, { SweetAlertResult } from 'sweetalert2';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,HttpClientModule,ReactiveFormsModule,CommonModule,RouterModule,RouterLink,
MatFormFieldModule,MatInputModule,MatButtonModule,MatCardModule,MatIconModule,
     

  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent{
 loginForm: FormGroup;
  loginSuccess = '';
  loginError = '';
  username :String ='' ;
 timer: number = 60;
 otpControls = [0, 1, 2, 3];
  hidePassword = true;

    AuthRequest :any ={
     
    "username":"",
    "password":""
    }
     

    http=inject(HttpClient);

    router=inject(Router)


  
  // loginResponse :any= null;

    loginResponse: string | null = null;
  errorMessage: string | undefined;
  successMessage: string | undefined;



  constructor(private fb: FormBuilder,private ngZone: NgZone) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', Validators.required]
    });



     const emailId = localStorage.getItem('userName');

 this.initListener();
    this.resetTimeout();
      if(emailId){
// this.emailIds=emailId;
      }
  }
 


  onOtpInput(event: any, index: number): void {
    const value = event.target.value;
    if (value && index < this.otpControls.length - 1) {
      const next = document.getElementById(`otp-${index + 1}`);
      if (next) next.focus();
    } else if (!value && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      if (prev) prev.focus();
    }
  }



 showSuccessToast(): void {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 1000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer);
        toast.addEventListener('mouseleave', Swal.resumeTimer);
      }
    });

    Toast.fire({
      icon: 'success',
      title: 'Signed in successfully'
    });
  }











openOtpPopup() {



  
      this.http.post(`http://localhost:9090/sendOtp?emailId=${this.username}`, {},{
        responseType: 'text'
      })
      .subscribe({

        next:(response2)=>{
              
             alert("✅ Otp send Successfully");

        }
      });
 
 Swal.fire({
  title: 'OTP Verification',
  html: `
    <div style="display: flex; justify-content: space-between; gap: 10px;">
      <input id="otp-0" maxlength="1" style="width: 40px; text-align: center;" type="text" inputmode="numeric" pattern="[0-9]*" />
      <input id="otp-1" maxlength="1" style="width: 40px; text-align: center;" type="text" inputmode="numeric" pattern="[0-9]*" />
      <input id="otp-2" maxlength="1" style="width: 40px; text-align: center;" type="text" inputmode="numeric" pattern="[0-9]*" />
      <input id="otp-3" maxlength="1" style="width: 40px; text-align: center;" type="text" inputmode="numeric" pattern="[0-9]*" />
    </div>
  `,
  confirmButtonText: 'Verify OTP',
  showCancelButton: true,
  focusConfirm: false,
  didOpen: () => {
    for (let i = 0; i < 4; i++) {
      const input = document.getElementById(`otp-${i}`) as HTMLInputElement | null;
      if (!input) continue;

      input.addEventListener('input', (e) => {
        const target = e.target as HTMLInputElement;
        if (target.value.length === 1 && i < 3) {
          const nextInput = document.getElementById(`otp-${i + 1}`) as HTMLInputElement | null;
          if (nextInput) nextInput.focus();
        }
      });

      input.addEventListener('keydown', (e) => {
        const inp = e.target as HTMLInputElement;
        if (e.key === 'Backspace' && inp.value === '' && i > 0) {
          const prevInput = document.getElementById(`otp-${i - 1}`) as HTMLInputElement | null;
          if (prevInput) prevInput.focus();
        }
      });
    }
  },
  preConfirm: () => {
    const otpDigits: string[] = [];
    for (let i = 0; i < 4; i++) {
      const input = document.getElementById(`otp-${i}`) as HTMLInputElement | null;
      if (!input) {
        Swal.showValidationMessage(`OTP input ${i + 1} is missing`);
        return false;
      }
      const val = input.value;
      if (!val || !val.match(/^\d$/)) {
        Swal.showValidationMessage(`Please enter a valid digit in OTP box ${i + 1}`);
        return false;
      }
      otpDigits.push(val);
    }
    return otpDigits.join('');
  }
}).then((result) => {
    if (result.isConfirmed) {
      const otp = result.value;
      // Call your verify OTP API here with 'otp' emailId=${emailId}


      this.http.post<any>(`http://localhost:9090/verifyotp?emailId=${this.username}&otp=${otp}`, {}).subscribe({
        next: (response) => {
          if (response === true || response?.success === true) {
            Swal.fire('Success!', 'OTP verified successfully.', 'success');
            this.router.navigate(['/layout']);
            // this.showSuccessToast();
          } else {
            Swal.fire('Invalid OTP', 'Please try again.', 'error');
            alert("Invalid Otp")
            this.openOtpPopup();
          }
        },
        error: () => {
          Swal.fire('Error', 'Something went wrong.', 'error');


        }
      });
    }
  });

  // Optional: auto-focus first input after popup opens
  setTimeout(() => {
    const firstInput = document.getElementById('otp-0') as HTMLInputElement;
    if(firstInput) firstInput.focus();
  }, 100);
}












// Swal.fire({
//   title: 'OTP Verification',
//   html: `
//     <div style="display: flex; justify-content: space-between; gap: 10px;">
//       <input id="otp-0" maxlength="1" style="width: 40px; text-align: center;" type="text" inputmode="numeric" pattern="[0-9]*" />
//       <input id="otp-1" maxlength="1" style="width: 40px; text-align: center;" type="text" inputmode="numeric" pattern="[0-9]*" />
//       <input id="otp-2" maxlength="1" style="width: 40px; text-align: center;" type="text" inputmode="numeric" pattern="[0-9]*" />
//       <input id="otp-3" maxlength="1" style="width: 40px; text-align: center;" type="text" inputmode="numeric" pattern="[0-9]*" />
//     </div>
//   `,
//   confirmButtonText: 'Verify OTP',
//   showCancelButton: true,
//   focusConfirm: false,
//   didOpen: () => {
//     // Add event listeners for auto focus
//     for(let i = 0; i < 4; i++) {
//       const input = document.getElementById(`otp-${i}`);
//       input.addEventListener('input', (e) => {
//         const target = e.target;
//         if (target.value.length === 1 && i < 3) {
//           const nextInput = document.getElementById(`otp-${i + 1}`);
//           nextInput.focus();
//         }
//       });

//       // Optional: Move focus back on backspace if empty
//       input.addEventListener('keydown', (e) => {
//         if (e.key === 'Backspace' && input.value === '' && i > 0) {
//           const prevInput = document.getElementById(`otp-${i - 1}`);
//           prevInput.focus();
//         }
//       });
//     }
//   },
//   preConfirm: () => {
//     const otpDigits = [];
//     for(let i = 0; i < 4; i++) {
//       const val = document.getElementById(`otp-${i}`).value;
//       if (!val || !val.match(/^\d$/)) {
//         Swal.showValidationMessage(`Please enter a valid digit in OTP box ${i + 1}`);
//         return false;
//       }
//       otpDigits.push(val);
//     }
//     return otpDigits.join('');
//   }
// });


  onSubmit() {


  if (this.loginForm.invalid) {
      this.errorMessage = 'Please fill in all fields correctly.';
      this.successMessage = '';
      return;
    }
 
    // const authRequest = this.loginForm.value;
 

    // this.emailIds=this.loginForm.value.userName;

        const authRequest = {
          ...this.loginForm.value,
          userName:this.username
        }
    // this.emailIds=authRequest.userName;
    this.http.post<any>('http://localhost:8085/NihilentBank/auth', authRequest,)
      .subscribe({
        next: (response) => {

          
          localStorage.setItem('userName',authRequest.username);
               localStorage.setItem('mobileNumber',response.mobileNumber);
               localStorage.setItem('name',response.name);
          localStorage.setItem('roles',response.roles)
          console.log('Login successful:', response);
          this.successMessage = response.message;
          this.errorMessage = '';
          localStorage.setItem('token', response.token);
          this.openOtpPopup();
        


        },



     
        error: (error) => {
          console.error('Login error:', error);

          alert("Invalid Username Or Password !")
          this.errorMessage = 'Login failed. Please check your credentials.';
          this.successMessage = '';
        }
      });



    }



     private timeout: any;
  private readonly AUTO_LOGOUT_TIME = 15 * 60 * 1000; // 5 minutes

  // constructor(private auth: AuthService, private router: Router, private ngZone: NgZone) {
  //   this.initListener();
  //   this.resetTimeout();
  // }




  
     confirmSaveChanges(): void {
      Swal.fire({
        title: 'Do you want to Logout?',
        showDenyButton: true,
        // showCancelButton: true,
        confirmButtonText: 'Yes',
        denyButtonText: `No`
      }).then((result) => {
        if (result.isConfirmed) {
  
           if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('roles');
        localStorage.removeItem('userName');
         localStorage.removeItem('accountNumber');
        //  localStorage.removeItem('accountNumber');
         localStorage.clear()
        // or sessionStorage.clear()
      }
          this.router.navigate(['/home']);
          // Swal.fire('Saved!', '', 'success');
        } else if (result.isDenied) {
          // Swal.fire('Changes are not saved', '', 'info');
        }
      });
    }
  
  
    logout() {
  
  localStorage.removeItem('token');
        localStorage.removeItem('roles');
        localStorage.removeItem('userName');
         localStorage.removeItem('accountNumber');
        //  localStorage.removeItem('accountNumber');
         localStorage.clear()
     
  
      // Redirect to login
      
    }

  initListener(): void {
    this.ngZone.runOutsideAngular(() => {
      ['click', 'mousemove', 'keydown', 'scroll'].forEach(event => {
        window.addEventListener(event, () => this.resetTimeout());
      });
    });
  }

  resetTimeout(): void {
    if (this.timeout) clearTimeout(this.timeout);

    this.timeout = setTimeout(() => {
      this.ngZone.run(() => {
        this.logout();
        alert('Session expired due to inactivity.');
        this.router.navigate(['/login']);
      });
    }, this.AUTO_LOGOUT_TIME);
  }



}
