import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-forgetpassword',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './forgetpassword.component.html',
  styleUrls: ['./forgetpassword.component.css']
})
export class ForgetpasswordComponent {
  forgetPasswordForm!: FormGroup;
  isSubmitted = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    console.log('🎯 ForgetPassword Component Loaded');
    this.initializeForm();
  }

  initializeForm(): void {
    this.forgetPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  hasError(fieldName: string, errorType: string): boolean {
    const field = this.forgetPasswordForm.get(fieldName);
    return !!(field?.hasError(errorType) && (field?.touched || field?.dirty));
  }

  onSubmit(): void {
    this.isSubmitted = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.forgetPasswordForm.valid) {
      const email = this.forgetPasswordForm.value.email;
      console.log('Password reset email sent to:', email);
      this.successMessage = `Password reset instructions have been sent to ${email}`;
      
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 3000);
      
    } else {
      Object.keys(this.forgetPasswordForm.controls).forEach(key => {
        this.forgetPasswordForm.get(key)?.markAsTouched();
      });
      this.errorMessage = 'Please enter a valid email';
    }
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}