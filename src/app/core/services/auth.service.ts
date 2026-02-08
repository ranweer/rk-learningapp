import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })

export class AuthService {
  private API = 'https://api.example.com';

  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
    return this.http.post<any>(`${this.API}/login`, data).pipe(
      tap((res: any) => localStorage.setItem('token', res.token))
    );
  }

  logout(): void {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  refreshToken(): Observable<string> {
    const refreshToken = localStorage.getItem('refreshToken');
    return this.http.post<{ accessToken: string }>(
      `${this.API}/refresh`,
      { refreshToken }
    ).pipe(
      tap((response) => {
        localStorage.setItem('accessToken', response.accessToken);
      }),
      map((response) => response.accessToken)
    );
  }
}
