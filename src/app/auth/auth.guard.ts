import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // ✅✅✅ CRITICAL FIX: Allow public auth routes
    const publicRoutes = [
      '/login',
      '/login/forgetpassword',
      '/login/signup'
    ];

    // Check if current URL is a public route
    const isPublicRoute = publicRoutes.some(publicRoute => 
      state.url === publicRoute || state.url.startsWith(publicRoute)
    );

    if (isPublicRoute) {
      console.log('Public route detected, allowing access:', state.url);
      return true; // ✅ Allow access without checking token
    }

    // ✅ For protected routes, check token
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('accessToken');

      if (token) {
        return true;
      }

      // No token for protected route, redirect to login
      console.log('No token, redirecting to login from:', state.url);
      // this.router.navigate(['/login'], {
      //   queryParams: { returnUrl: state.url }
      // });
        this.router.navigate(['/test'], {
        queryParams: { returnUrl: state.url }
      });
      return false;
    }

    // During SSR, allow navigation
    return true;
  }
}