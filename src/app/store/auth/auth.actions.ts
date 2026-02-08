import { createAction, props } from '@ngrx/store';
import { AuthModelRequest, AuthModelRespoce } from '../../models/auth.model';

// Login Actions
export const login = createAction(
  '[Auth] Login',
  props<{ credentials: AuthModelRequest }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ response: AuthModelRespoce }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);

// Logout Actions
export const logout = createAction('[Auth] Logout');

export const logoutSuccess = createAction('[Auth] Logout Success');

// Refresh Token Actions
export const refreshToken = createAction('[Auth] Refresh Token');

export const refreshTokenSuccess = createAction(
  '[Auth] Refresh Token Success',
  props<{ accessToken: string }>()
);

export const refreshTokenFailure = createAction(
  '[Auth] Refresh Token Failure',
  props<{ error: string }>()
);

// Load Auth State from Storage
export const loadAuthState = createAction(
  '[Auth] Load Auth State',
  props<{ authState: AuthModelRespoce | null }>()
);
