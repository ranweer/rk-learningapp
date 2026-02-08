import { Component, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

// ============================================
// LEARNING: Another Child Component Example
// ============================================
// Demonstrates @Output with user interaction

@Component({
  selector: 'app-terms-conditions',
  standalone: true,
  imports: [
    CommonModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './terms-conditions.component.html',
  styleUrls: ['./terms-conditions.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TermsConditionsComponent {
  
  // ============================================
  // LEARNING: @Output for event communication
  // ============================================
  @Output() acceptedChange = new EventEmitter<boolean>();
  
  accepted: boolean = false;  // Public so it can be accessed in template
  showTerms: boolean = false;

  onCheckboxChange(checked: boolean): void {
    this.accepted = checked;
    console.log('📋 Terms checkbox changed:', checked);
    
    // Emit to parent
    this.acceptedChange.emit(checked);
  }

  toggleTermsVisibility(): void {
    this.showTerms = !this.showTerms;
  }

  // Public method accessible via @ViewChild
  public isAccepted(): boolean {
    return this.accepted;
  }
}
