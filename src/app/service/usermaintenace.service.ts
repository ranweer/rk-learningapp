import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { usermaintenanceRequest } from '../models/usermaintenance.model';

@Injectable({
  providedIn: 'root'
})
export class UserMaintenanceService {
  private apiUrl = 'https://dummyjson.com/users/add';

  constructor(private http: HttpClient) {}

  // Method to add a user by passing the required parameters in the body
  addUser(user: usermaintenanceRequest): Observable<usermaintenanceRequest> {
    return this.http.post<usermaintenanceRequest>(this.apiUrl, user);
  }
}