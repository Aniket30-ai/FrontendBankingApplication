import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-saving-account',
  standalone: true,
  imports: [MatToolbarModule,MatCardModule, MatButtonModule,MatIconModule,CommonModule,ReactiveFormsModule,FormsModule,RouterModule,RouterLink,RouterOutlet],
  templateUrl: './saving-account.component.html',
  styleUrl: './saving-account.component.css'
})
export class SavingAccountComponent {

}
