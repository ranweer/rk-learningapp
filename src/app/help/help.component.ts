import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatExpansionModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './help.component.html',
  styleUrls: ['./help.component.css']
})
export class HelpComponent {
  faqs = [
    {
      question: 'How do I update my profile?',
      answer: 'Navigate to the Profile page from the sidebar menu and click the "Save Profile" button after making changes.'
    },
    {
      question: 'How do I change my settings?',
      answer: 'Go to the Settings page where you can modify your preferences, theme, language, and notification settings.'
    },
    {
      question: 'Where can I view my notifications?',
      answer: 'Click on the Notifications link in the sidebar to see all your recent notifications and their status.'
    },
    {
      question: 'How do I generate reports?',
      answer: 'Visit the Reports page to view and download available reports for your account.'
    }
  ];
}