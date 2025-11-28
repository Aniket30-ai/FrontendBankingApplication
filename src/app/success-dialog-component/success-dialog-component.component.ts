import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-success-dialog-component',
  standalone: true,
  imports: [CommonModule, MatDialogModule,RouterLink],
  templateUrl: './success-dialog-component.component.html',
  styleUrl: './success-dialog-component.component.css'
})
export class SuccessDialogComponentComponent {
constructor(@Inject(MAT_DIALOG_DATA) public data: any

,public dialogRef: MatDialogRef<SuccessDialogComponentComponent>

) {}

router=inject(Router);

goToLogin() {
  // Close the dialog first
  this.dialogRef.close();

  // After dialog is closed, navigate to login
  this.dialogRef.afterClosed().subscribe(() => {
    this.router.navigate(['/login']);
  });
}
}
