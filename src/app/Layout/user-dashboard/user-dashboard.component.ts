import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MenueConstant } from '../../Model/MenueConstant';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import Swal from 'sweetalert2';
import {MatMenuModule} from '@angular/material/menu';
// import {MatButtonModule} from '@angular/material/button';


@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [RouterOutlet,CommonModule,RouterLink,MatToolbarModule,MatMenuModule,MatButtonModule,MatIconModule,RouterLink],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent {

   name: any= '';

      storedName: any= '';
  router=inject(Router)
  menus :any=[];


  filterMenue:any [] =[];

  roles:string='';

  constructor(){

  //  debugger;
    this.menus=MenueConstant.menus;


    const getroles= localStorage.getItem('roles');


    const name = localStorage.getItem('name');


    // this.mobileNumber=Number(mobileNumberStr);
        // this.name= sessionStorage.getItem('name');


    if(getroles!=null){
      this.roles=getroles;
    
    }

     if(name!=null){
      this.name=name;
    
    }


    this.menus.forEach((element:any) => {
      

   const isPresent=   element.roles.find((roles:any)=> roles==this.roles)


   if(isPresent!=undefined){


    this.filterMenue.push(element);
   }



    });
  }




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

    this.confirmSaveChanges();
   

    // Redirect to login
    
  }


  viewProfile(){

    this.router.navigate(['/layout/user_profile']);
  }
































  profileName = 'Aniket Dhakate'; 
// const userData = localStorage.getItem('user');
// if (userData) {
//   const user = JSON.parse(userData); // user is now an object
//   console.log(user.name);
// }

    

    transactions = [
    { date: '2025-06-30', description: 'Salary Deposit', amount: 3500 },
    { date: '2025-06-28', description: 'Electricity Bill', amount: -120 },
    { date: '2025-06-25', description: 'Grocery Store', amount: -95.5 },
    { date: '2025-06-20', description: 'Movie Tickets', amount: -30 },
    { date: '2025-06-15', description: 'Stock Dividend', amount: 200 },
  ];
    
  


}
