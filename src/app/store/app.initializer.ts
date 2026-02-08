import { APP_INITIALIZER, Provider, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Store } from '@ngrx/store';
import * as AuthActions from './auth/auth.actions';
import { AuthModelRespoce } from '../models/auth.model';

export function initializeAuthState(store: Store, platformId: object) {
  return () => {
    // Only load from localStorage in browser environment
    if (!isPlatformBrowser(platformId)) {
      return;
    }
    
    // Load auth state from localStorage when app initializes
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const authState: AuthModelRespoce = JSON.parse(userStr);
        store.dispatch(AuthActions.loadAuthState({ authState }));
      } catch (error) {
        console.error('Failed to load auth state on app initialization', error);
      }
    }
  };
}

export const authInitializerProvider: Provider = {
  provide: APP_INITIALIZER,
  useFactory: initializeAuthState,
  deps: [Store, PLATFORM_ID],
  multi: true
};
