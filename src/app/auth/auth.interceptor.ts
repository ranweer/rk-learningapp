import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../core/services/auth.service';

import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse,
} from '@angular/common/http';


@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private isRefreshing = false;

  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const accessToken = localStorage.getItem('accessToken');

    // Clone the request and add the Authorization header
    const clonedRequest = accessToken
      ? req.clone({ setHeaders: { Authorization: `Bearer ${accessToken}` } })
      : req;

    return next.handle(clonedRequest).pipe(
      catchError((error) => {
        if (error instanceof HttpErrorResponse && error.status === 401 && !this.isRefreshing) {
          this.isRefreshing = true;

          // Attempt to refresh the token
          return this.authService.refreshToken().pipe(
            switchMap((newToken) => {
              this.isRefreshing = false;
              localStorage.setItem('accessToken', newToken);
              return next.handle(
                req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } })
              );
            }),
            catchError((refreshError) => {
              this.isRefreshing = false;
              this.authService.logout(); // Log out if refresh fails
              return throwError(refreshError);
            })
          );
        }

        return throwError(error);
      })
    );
  }
}