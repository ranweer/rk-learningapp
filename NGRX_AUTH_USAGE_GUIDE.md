# NgRx Auth Store - Usage Guide

This guide explains how to use the NgRx store for authentication state management in your Angular application.

## Overview

The authentication state is now managed by NgRx, providing:
- Centralized state management
- Predictable state updates
- Time-travel debugging with Redux DevTools
- Easy state access across components

## Store Structure

```typescript
interface AuthState {
  user: AuthModelRespoce | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
```

## How to Use in Components

### 1. Login Component Example

```typescript
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as AuthActions from './store/auth/auth.actions';
import * as AuthSelectors from './store/auth/auth.selectors';
import { LoginService } from './service/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="login-container">
      <form (ngSubmit)="onLogin()">
        <input [(ngModel)]="username" placeholder="Username" />
        <input [(ngModel)]="password" type="password" placeholder="Password" />
        <button type="submit" [disabled]="(loading$ | async)">
          {{ (loading$ | async) ? 'Logging in...' : 'Login' }}
        </button>
      </form>
      
      <div *ngIf="error$ | async as error" class="error">
        {{ error }}
      </div>
      
      <div *ngIf="isAuthenticated$ | async">
        <p>Welcome, {{ (user$ | async)?.firstName }}!</p>
      </div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  
  // Observable from store
  isAuthenticated$ = this.authService.isAuthenticated$;
  user$ = this.authService.user$;
  loading$ = this.authService.loading$;
  error$ = this.authService.error$;

  constructor(
    private store: Store,
    private authService: LoginService
  ) {}

  onLogin() {
    const credentials = {
      username: this.username,
      password: this.password
    };
    
    // Dispatch login action
    this.store.dispatch(AuthActions.login({ credentials }));
  }
  
  onLogout() {
    // Dispatch logout action
    this.store.dispatch(AuthActions.logout());
  }
}
```

### 2. Using Auth Service (Recommended)

The `LoginService` now provides convenient observables:

```typescript
import { Component } from '@angular/core';
import { LoginService } from './service/auth.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div *ngIf="authService.isAuthenticated$ | async">
      <h2>Welcome {{ (authService.userInfo$ | async)?.firstName }}!</h2>
      <button (click)="logout()">Logout</button>
    </div>
  `
})
export class DashboardComponent {
  constructor(public authService: LoginService) {}
  
  logout() {
    this.authService.logout();
  }
}
```

### 3. Direct Store Access

```typescript
import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as AuthSelectors from './store/auth/auth.selectors';
import { AuthModelRespoce } from './models/auth.model';

@Component({
  selector: 'app-profile',
  template: `
    <div *ngIf="user$ | async as user">
      <h2>{{ user.firstName }} {{ user.lastName }}</h2>
      <p>Email: {{ user.email }}</p>
      <img [src]="user.image" alt="Profile" />
    </div>
  `
})
export class ProfileComponent implements OnInit {
  user$!: Observable<AuthModelRespoce | null>;
  
  constructor(private store: Store) {}
  
  ngOnInit() {
    this.user$ = this.store.select(AuthSelectors.selectUser);
  }
}
```

### 4. Auth Guard with NgRx

```typescript
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map } from 'rxjs/operators';
import * as AuthSelectors from './store/auth/auth.selectors';

export const authGuard = () => {
  const store = inject(Store);
  const router = inject(Router);
  
  return store.select(AuthSelectors.selectIsAuthenticated).pipe(
    map(isAuthenticated => {
      if (!isAuthenticated) {
        router.navigate(['/login']);
        return false;
      }
      return true;
    })
  );
};
```

## Available Actions

```typescript
// Login
store.dispatch(AuthActions.login({ credentials: { username, password } }));

// Logout
store.dispatch(AuthActions.logout());

// Refresh Token
store.dispatch(AuthActions.refreshToken());
```

## Available Selectors

```typescript
// Get entire auth state
store.select(AuthSelectors.selectAuthState)

// Get specific parts
store.select(AuthSelectors.selectUser)
store.select(AuthSelectors.selectAccessToken)
store.select(AuthSelectors.selectRefreshToken)
store.select(AuthSelectors.selectIsAuthenticated)
store.select(AuthSelectors.selectAuthLoading)
store.select(AuthSelectors.selectAuthError)
store.select(AuthSelectors.selectUserInfo)
```

## Redux DevTools

The store is configured with Redux DevTools. Install the browser extension to:
- Inspect state changes
- Time-travel debugging
- Export/import state
- Track actions and effects

Chrome: [Redux DevTools Extension](https://chrome.google.com/webstore/detail/redux-devtools/)
Firefox: [Redux DevTools Extension](https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/)

## Benefits

1. **Centralized State**: All auth data in one place
2. **Predictable Updates**: State changes only through actions
3. **Easy Testing**: Pure functions are easy to test
4. **Debugging**: Time-travel and action logging
5. **Performance**: Selector memoization
6. **Type Safety**: Full TypeScript support

## Token Persistence

The implementation automatically:
- Saves tokens to localStorage on login
- Loads tokens from localStorage on app startup
- Clears localStorage on logout

## Error Handling

All async operations (login, logout, token refresh) handle errors and update the `error` property in the state. Subscribe to `selectAuthError` to display error messages.
