import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatGridListModule,
    MatIconModule
  ],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.css']
})
export class AnalyticsComponent {
  stats = [
    { title: 'Total Users', value: '1,245', icon: 'people', color: '#4CAF50' },
    { title: 'Active Sessions', value: '342', icon: 'trending_up', color: '#2196F3' },
    { title: 'Reports Generated', value: '89', icon: 'assessment', color: '#FF9800' },
    { title: 'System Uptime', value: '99.9%', icon: 'check_circle', color: '#9C27B0' }
  ];
}