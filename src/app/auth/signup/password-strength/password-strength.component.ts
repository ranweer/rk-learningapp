import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

// ============================================
// LEARNING: Child Component with @Input & @Output
// ============================================
// This component demonstrates:
// 1. @Input - Receive data from parent
// 2. @Output - Send events to parent
// 3. OnChanges lifecycle hook
// 4. OnPush change detection strategy

@Component({
  selector: 'app-password-strength',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressBarModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './password-strength.component.html',
  styleUrls: ['./password-strength.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PasswordStrengthComponent implements OnChanges {
  
  // ============================================
  // LEARNING: @Input Decorator
  // ============================================
  // @Input allows parent component to pass data to this child
  // Parent binding: [password]="someValue"
  @Input() password: string = '';
  
  // ============================================
  // LEARNING: @Output Decorator
  // ============================================
  // @Output allows child to emit events to parent
  // Parent binding: (strengthChange)="handleEvent($event)"
  @Output() strengthChange = new EventEmitter<number>();
  @Output() visibilityToggle = new EventEmitter<boolean>();
  
  // Component state
  strength: number = 0;
  strengthLabel: string = 'None';
  strengthColor: string = '#ccc';
  passwordVisible: boolean = false;
  
  // Password criteria checks
  criteria = {
    minLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false
  };

  // ============================================
  // LEARNING: OnChanges Lifecycle Hook
  // ============================================
  // Called whenever @Input properties change
  // This is where we react to parent data changes
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['password']) {
      console.log('🔄 Password input changed:', changes['password'].currentValue);
      this.calculateStrength();
    }
  }

  private calculateStrength(): void {
    if (!this.password) {
      this.strength = 0;
      this.strengthLabel = 'None';
      this.strengthColor = '#ccc';
      this.resetCriteria();
      this.emitStrength();
      return;
    }

    // Check each criterion
    this.criteria.minLength = this.password.length >= 8;
    this.criteria.hasUpperCase = /[A-Z]/.test(this.password);
    this.criteria.hasLowerCase = /[a-z]/.test(this.password);
    this.criteria.hasNumber = /[0-9]/.test(this.password);
    this.criteria.hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(this.password);

    // Calculate strength (0-5)
    this.strength = Object.values(this.criteria).filter(Boolean).length;
    
    // Update label and color based on strength
    this.updateStrengthDisplay();
    
    // ============================================
    // LEARNING: Emit event to parent via @Output
    // ============================================
    this.emitStrength();
  }

  private updateStrengthDisplay(): void {
    switch (this.strength) {
      case 0:
      case 1:
        this.strengthLabel = 'Very Weak';
        this.strengthColor = '#f44336';
        break;
      case 2:
        this.strengthLabel = 'Weak';
        this.strengthColor = '#ff9800';
        break;
      case 3:
        this.strengthLabel = 'Fair';
        this.strengthColor = '#ffc107';
        break;
      case 4:
        this.strengthLabel = 'Good';
        this.strengthColor = '#8bc34a';
        break;
      case 5:
        this.strengthLabel = 'Strong';
        this.strengthColor = '#4caf50';
        break;
    }
  }

  private resetCriteria(): void {
    Object.keys(this.criteria).forEach(key => {
      (this.criteria as any)[key] = false;
    });
  }

  private emitStrength(): void {
    // Emit the strength value to parent component
    this.strengthChange.emit(this.strength);
  }

  // ============================================
  // LEARNING: Toggle password visibility
  // ============================================
  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
    
    // Emit visibility state to parent
    this.visibilityToggle.emit(this.passwordVisible);
  }

  // ============================================
  // Public method accessible via @ViewChild
  // ============================================
  public getStrengthLabel(): string {
    return this.strengthLabel;
  }

  public getStrength(): number {
    return this.strength;
  }
}
