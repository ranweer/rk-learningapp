import { createReducer, on } from '@ngrx/store';
import { AuthState, initialAuthState } from './auth.state';
import * as AuthActions from './auth.actions';

export const authReducer = createReducer(
  initialAuthState,
  
  // Login Actions
  on(AuthActions.login, (state): AuthState => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(AuthActions.loginSuccess, (state, { response }): AuthState => ({
    ...state,
    user: response,
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
    isAuthenticated: true,
    loading: false,
    error: null
  })),
  
  on(AuthActions.loginFailure, (state, { error }): AuthState => ({
    ...state,
    loading: false,
    error,
    isAuthenticated: false
  })),
  
  // Logout Actions
  on(AuthActions.logout, (state): AuthState => ({
    ...state,
    loading: true
  })),
  
  on(AuthActions.logoutSuccess, (): AuthState => ({
    ...initialAuthState
  })),
  
  // Refresh Token Actions
  on(AuthActions.refreshToken, (state): AuthState => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(AuthActions.refreshTokenSuccess, (state, { accessToken }): AuthState => ({
    ...state,
    accessToken,
    loading: false,
    error: null
  })),
  
  on(AuthActions.refreshTokenFailure, (state, { error }): AuthState => ({
    ...state,
    loading: false,
    error
  })),
  
  // Load Auth State from Storage
  on(AuthActions.loadAuthState, (state, { authState }): AuthState => {
    if (authState) {
      return {
        ...state,
        user: authState,
        accessToken: authState.accessToken,
        refreshToken: authState.refreshToken,
        isAuthenticated: true
      };
    }
    return state;
  })
);
