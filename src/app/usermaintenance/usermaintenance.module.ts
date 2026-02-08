import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserMaintenanceRoutingModule } from './usermaintenance-routing.module';
import { UserMaintenanceComponent } from './usermaintenance.component';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  imports: [
    CommonModule,
    UserMaintenanceRoutingModule,
    UserMaintenanceComponent, // Importing standalone UserMaintenanceComponent
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class UserMaintenanceModule {}