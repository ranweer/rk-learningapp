import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AnalyticsComponent } from './analytics.component';

const routes: Routes = [
  { path: '', component: AnalyticsComponent }
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes), AnalyticsComponent], // Importing standalone AnalyticsComponent
})
export class AnalyticsModule {}