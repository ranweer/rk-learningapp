import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { usermaintenanceRequest } from '../models/usermaintenance.model';
import { UserMaintenanceService } from '../service/usermaintenace.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usermaintenance',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatIconModule
  ],
  templateUrl: './usermaintenance.component.html',
  styleUrls: ['./usermaintenance.component.css'],
})
export class UserMaintenanceComponent {
  displayedColumns: string[] = ['firstName', 'lastName', 'email', 'username', 'actions'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  userDetails = {
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    email: ''
  };

  constructor(private router: Router, private userMaintenanceService: UserMaintenanceService) {}

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form Submitted', form.value);
    } else {
      console.log('Form is invalid');
    }
  }

  applyFilter(filterValue: string) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  addUser() {
    debugger;
    this.userMaintenanceService.addUser(this.userDetails).subscribe(
      (response) => {
        console.log('User added successfully:', response);
         this.router.navigate(['/dashboard']);
      },
      (error) => {
        console.error('Error adding user:', error);
      }
    );
  }

}
