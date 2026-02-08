import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent {
  notifications = [
    { date: '2026-01-24', message: 'Your profile was updated.', status: 'Read' },
    { date: '2026-01-23', message: 'New report is available.', status: 'Unread' }
  ];
}