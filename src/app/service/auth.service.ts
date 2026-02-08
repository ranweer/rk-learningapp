import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';
import { AuthModelRequest, AuthModelRespoce } from '../models/auth.model';
import { Store } from '@ngrx/store';
import * as AuthActions from '../store/auth/auth.actions';
import * as AuthSelectors from '../store/auth/auth.selectors';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private platformId = inject(PLATFORM_ID);
  private isBrowser: boolean;

  // Selectors for components to use
  isAuthenticated$: Observable<boolean>;
  user$: Observable<AuthModelRespoce | null>;
  userInfo$: Observable<any>;
  accessToken$: Observable<string | null>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  constructor(
    private store: Store
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    // Initialize selectors
    this.isAuthenticated$ = this.store.select(AuthSelectors.selectIsAuthenticated);
    this.user$ = this.store.select(AuthSelectors.selectUser);
    this.userInfo$ = this.store.select(AuthSelectors.selectUserInfo);
    this.accessToken$ = this.store.select(AuthSelectors.selectAccessToken);
    this.loading$ = this.store.select(AuthSelectors.selectAuthLoading);
    this.error$ = this.store.select(AuthSelectors.selectAuthError);
    
    // Load auth state from localStorage on service initialization (browser only)
    if (this.isBrowser) {
      this.loadAuthStateFromStorage();
    }
  }

  // Dispatch login action - used by components
  login(data: AuthModelRequest): void {
    this.store.dispatch(AuthActions.login({ credentials: data }));
  }

  // Dispatch logout action
  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }

  // Dispatch refresh token action
  refreshToken(): void {
    this.store.dispatch(AuthActions.refreshToken());
  }

  // Load auth state from localStorage on app startup (browser only)
  private loadAuthStateFromStorage(): void {
    if (!this.isBrowser) {
      return;
    }
    
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const authState: AuthModelRespoce = JSON.parse(userStr);
        this.store.dispatch(AuthActions.loadAuthState({ authState }));
      } catch (error) {
        console.error('Failed to load auth state from storage', error);
      }
    }
  }
}
