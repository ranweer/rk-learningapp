import { Component, OnInit, ViewChild } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { DashboardService } from '../service/dashboard.service'; // Import the service
import { MatIconModule } from '@angular/material/icon';
import { dashboardModel, DashboardModelKey } from '../models/dashboard.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    MatCardModule,
    CommonModule,
    MatButtonModule,
    RouterModule,
    MatIconModule,
    MatFormFieldModule, // ✅ Added MatFormFieldModule
    MatInputModule,    // ✅ Added MatInputModule
    MatTableModule,    // ✅ Added MatTableModule
    MatPaginatorModule, // ✅ Added MatPaginatorModule
    MatSortModule      // ✅ Added MatSortModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  displayedColumns: string[] = ['firstName', 'email', 'username', 'phone', 'birthDate', 'university', 'actions'];
  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  users: dashboardModel[] = []; // Initialize the array to fix the error
  filteredUsers: dashboardModel[] = []; // Initialize the array

  constructor(private router: Router, private dashboardService: DashboardService) { } // Inject the service

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.dashboardService.fetchUsers().subscribe({
      next: (data) => {
        this.dataSource.data = data.users;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.users = data.users; // Bind the fetched data to the users array
        this.filteredUsers = [...this.users]; // Initialize filteredUsers with all users
      },
      error: (err) => {
        console.error('Error fetching users:', err);
      }
    });
  }

  // Method to filter users based on input
  filterUsers(event: Event, key: DashboardModelKey) {
    const value = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredUsers = this.users.filter((user) =>
      user[key]?.toString().toLowerCase().includes(value)
    );
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNewUser() {
    this.router.navigate(['/usermaintenance']);
  }
  deleteUser(id: number) {
  alert('Delete user with ID: ' + id);
  }
  editUser(id: number) {
    alert('Edit user with ID: ' + id);
    this.router.navigate(['/usermaintenance', id]);
  }

  // Export table data to Excel
  exportToExcel(): void {
    // Prepare data with headers
    const dataToExport = this.dataSource.data.map(user => ({
      'First Name': user.firstName,
      'Email': user.email,
      'Username': user.username,
      'Phone': user.phone,
      'Birth Date': user.birthDate,
      'University': user.university
    }));

    // Create worksheet from data
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(dataToExport);

    // Create workbook
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Users');

    // Generate Excel file and trigger download
    const fileName = `users_${new Date().getTime()}.xlsx`;
    XLSX.writeFile(wb, fileName);
  }

  // Import data from Excel
  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        try {
          // Read the file
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });

          // Get the first sheet
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];

          // Convert to JSON
          const jsonData = XLSX.utils.sheet_to_json(firstSheet, { raw: false });

          // Map imported data to match your model structure
          const importedUsers = jsonData.map((row: any) => ({
            firstName: row['First Name'] || row['firstName'] || '',
            email: row['Email'] || row['email'] || '',
            username: row['Username'] || row['username'] || '',
            phone: row['Phone'] || row['phone'] || '',
            birthDate: row['Birth Date'] || row['birthDate'] || '',
            university: row['University'] || row['university'] || '',
            id: Math.floor(Math.random() * 10000) // Generate temporary ID
          }));

          // Add imported data to the table
          const currentData = this.dataSource.data;
          this.dataSource.data = [...currentData, ...importedUsers];
          this.users = [...this.users, ...importedUsers];
          this.filteredUsers = [...this.users];

          alert(`Successfully imported ${importedUsers.length} users!`);
        } catch (error) {
          console.error('Error importing Excel file:', error);
          alert('Error importing file. Please check the file format.');
        }
      };
      reader.readAsArrayBuffer(file);
    }
  }

  // Trigger file input click
  triggerFileInput(): void {
    const fileInput = document.getElementById('excelFileInput') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  }
}
