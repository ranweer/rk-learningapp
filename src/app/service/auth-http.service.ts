import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthModelRequest, AuthModelRespoce } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthHttpService {
  private loginapiUrl = 'https://dummyjson.com/auth/login';

  constructor(private http: HttpClient) {}

  login(data: AuthModelRequest): Observable<AuthModelRespoce> {
    return this.http.post<AuthModelRespoce>(this.loginapiUrl, data);
  }

  refreshToken(refreshToken: string | null): Observable<string> {
    return this.http.post<{ accessToken: string }>(
      '/auth/refresh',
      { refreshToken }
    ).pipe(
      map((response) => response.accessToken)
    );
  }
}
