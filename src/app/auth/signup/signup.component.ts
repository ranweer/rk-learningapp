import { Component, OnInit, ViewChild, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

// Import child components and directives
import { PasswordStrengthComponent } from './password-strength/password-strength.component';
import { TermsConditionsComponent } from './terms-conditions/terms-conditions.component';
import { HighlightDirective } from '../../directives/highlight.directive';
import { ShowAfterDelayDirective } from '../../directives/show-after-delay.directive';

// ============================================
// LEARNING: Parent Component with All Concepts
// ============================================
// This component demonstrates:
// 1. @ViewChild - Access child components
// 2. OnPush Change Detection Strategy
// 3. Async Pipe usage
// 4. TrackBy for *ngFor optimization
// 5. Parent-child communication

interface Country {
  id: number;
  name: string;
  code: string;
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatStepperModule,
    PasswordStrengthComponent,
    TermsConditionsComponent,
    HighlightDirective,
    ShowAfterDelayDirective
  ],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
  // LEARNING: OnPush Change Detection Strategy
  // Only checks for changes when:
  // 1. Input properties change
  // 2. Events are triggered
  // 3. Observables emit new values with async pipe
  // 4. Manual change detection triggered
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SignupComponent implements OnInit, AfterViewInit {
  
  // ============================================
  // LEARNING: @ViewChild - Access Child Components
  // ============================================
  // ViewChild allows parent to access child component methods/properties
  @ViewChild(PasswordStrengthComponent) passwordStrengthChild!: PasswordStrengthComponent;
  @ViewChild(TermsConditionsComponent) termsChild!: TermsConditionsComponent;

  signupForm!: FormGroup;
  
  // ============================================
  // LEARNING: Async Pipe with Observables
  // ============================================
  // BehaviorSubject for reactive data
  private countriesSubject = new BehaviorSubject<Country[]>([
    { id: 1, name: 'United States', code: 'US' },
    { id: 2, name: 'United Kingdom', code: 'UK' },
    { id: 3, name: 'Canada', code: 'CA' },
    { id: 4, name: 'Australia', code: 'AU' },
    { id: 5, name: 'India', code: 'IN' },
    { id: 6, name: 'Germany', code: 'DE' }
  ]);
  
  // Observable for template with async pipe
  countries$: Observable<Country[]> = this.countriesSubject.asObservable();
  
  // Observable for filtered countries based on search
  filteredCountries$!: Observable<Country[]>;

  // Track password strength from child component
  passwordStrength: number = 0;
  
  // Track terms acceptance from child component
  termsAccepted: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
    this.setupFilteredCountries();
  }

  // ============================================
  // LEARNING: AfterViewInit - Access ViewChild
  // ============================================
  // ViewChild is only available after view initialization
  ngAfterViewInit(): void {
    console.log('✅ ViewChild components initialized:');
    console.log('Password Strength Component:', this.passwordStrengthChild);
    console.log('Terms Component:', this.termsChild);
    
    // Example: Call child component method
    setTimeout(() => {
      if (this.passwordStrengthChild) {
        console.log('Current password strength:', this.passwordStrengthChild.strength);
      }
    }, 100);
  }

  private initializeForm(): void {
    this.signupForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      country: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[1-9]\d{1,14}$/)]],
      countrySearch: [''] // For filtering countries
    });
  }

  private setupFilteredCountries(): void {
    // LEARNING: Observable transformation with async pipe
    this.filteredCountries$ = this.signupForm.get('countrySearch')!.valueChanges.pipe(
      map(searchTerm => this.filterCountries(searchTerm || ''))
    );
  }

  private filterCountries(searchTerm: string): Country[] {
    if (!searchTerm) {
      return this.countriesSubject.value;
    }
    const term = searchTerm.toLowerCase();
    return this.countriesSubject.value.filter(country =>
      country.name.toLowerCase().includes(term) ||
      country.code.toLowerCase().includes(term)
    );
  }

  // ============================================
  // LEARNING: TrackBy Function for *ngFor Optimization
  // ============================================
  // TrackBy tells Angular how to track items in a list
  // This prevents unnecessary re-rendering of unchanged items
  // Without trackBy: Angular recreates all DOM elements on any change
  // With trackBy: Angular only updates changed items
  trackByCountryId(index: number, country: Country): number {
    return country.id; // Use unique identifier
  }

  // Alternative trackBy using index
  trackByIndex(index: number, item: any): number {
    return index;
  }

  // ============================================
  // LEARNING: @Output Event Handlers
  // ============================================
  // Receive events from child components
  
  // Handle password strength changes from child
  onPasswordStrengthChange(strength: number): void {
    console.log('📊 Password strength updated:', strength);
    this.passwordStrength = strength;
    
    // LEARNING: With OnPush strategy, we might need manual change detection
    // But since we're updating a property used in template, Angular will detect it
  }

  // Handle terms acceptance from child
  onTermsChange(accepted: boolean): void {
    console.log('📋 Terms accepted:', accepted);
    this.termsAccepted = accepted;
  }

  // Handle password visibility toggle from child
  onPasswordVisibilityToggle(visible: boolean): void {
    console.log('👁️ Password visibility:', visible ? 'visible' : 'hidden');
  }

  // ============================================
  // Form Submission
  // ============================================
  onSubmit(): void {
    if (this.signupForm.invalid) {
      console.log('❌ Form is invalid');
      this.markFormGroupTouched(this.signupForm);
      return;
    }

    if (!this.termsAccepted) {
      alert('Please accept terms and conditions');
      return;
    }

    if (this.passwordStrength < 3) {
      alert('Password is too weak. Please choose a stronger password.');
      return;
    }

    const formValue = this.signupForm.value;
    console.log('✅ Signup form submitted:', formValue);
    
    // Call API here
    alert('Signup successful! (Demo)');
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  // Helper method to check form errors
  hasError(fieldName: string, errorCode: string): boolean {
    const field = this.signupForm.get(fieldName);
    return !!(field?.hasError(errorCode) && field?.touched);
  }

  // ============================================
  // LEARNING: Demonstrate ViewChild Usage
  // ============================================
  // Method to demonstrate accessing child component
  checkPasswordStrength(): void {
    if (this.passwordStrengthChild) {
      const strength = this.passwordStrengthChild.getStrengthLabel();
      console.log('Current password strength label:', strength);
      alert(`Password Strength: ${strength}`);
    }
  }

  checkTermsStatus(): void {
    if (this.termsChild) {
      const isAccepted = this.termsChild.isAccepted();
      console.log('Terms accepted status:', isAccepted);
      alert(`Terms Accepted: ${isAccepted}`);
    }
  }
}
