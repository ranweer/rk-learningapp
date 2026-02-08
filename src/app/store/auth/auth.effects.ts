import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, exhaustMap, tap } from 'rxjs/operators';
import { AuthHttpService } from '../../service/auth-http.service';
import * as AuthActions from './auth.actions';

export const authEffects = {
  login$: createEffect(
    (
      actions$ = inject(Actions),
      authHttp = inject(AuthHttpService),
      platformId = inject(PLATFORM_ID)
    ) => {
      const isBrowser = isPlatformBrowser(platformId);
      return actions$.pipe(
        ofType(AuthActions.login),
        exhaustMap(action =>
          authHttp.login(action.credentials).pipe(
            map(response => {
              // Store tokens in localStorage for persistence (browser only)
              if (isBrowser) {
                localStorage.setItem('accessToken', response.accessToken);
                localStorage.setItem('refreshToken', response.refreshToken);
                localStorage.setItem('user', JSON.stringify(response));
              }
              return AuthActions.loginSuccess({ response });
            }),
            catchError(error =>
              of(AuthActions.loginFailure({ 
                error: error.error?.message || 'Login failed' 
              }))
            )
          )
        )
      );
    },
    { functional: true }
  ),

  logout$: createEffect(
    (
      actions$ = inject(Actions),
      platformId = inject(PLATFORM_ID)
    ) => {
      const isBrowser = isPlatformBrowser(platformId);
      return actions$.pipe(
        ofType(AuthActions.logout),
        tap(() => {
          // Clear localStorage (browser only)
          if (isBrowser) {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
          }
        }),
        map(() => AuthActions.logoutSuccess())
      );
    },
    { functional: true }
  ),

  refreshToken$: createEffect(
    (
      actions$ = inject(Actions),
      authHttp = inject(AuthHttpService),
      platformId = inject(PLATFORM_ID)
    ) => {
      const isBrowser = isPlatformBrowser(platformId);
      return actions$.pipe(
        ofType(AuthActions.refreshToken),
        exhaustMap(() => {
          const refreshToken = isBrowser ? localStorage.getItem('refreshToken') : null;
          return authHttp.refreshToken(refreshToken).pipe(
            map(accessToken => {
              if (isBrowser) {
                localStorage.setItem('accessToken', accessToken);
              }
              return AuthActions.refreshTokenSuccess({ accessToken });
            }),
            catchError(error =>
              of(AuthActions.refreshTokenFailure({ 
                error: error.error?.message || 'Token refresh failed' 
              }))
            )
          );
        })
      );
    },
    { functional: true }
  )
};
