import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { LoginService } from '../../service/auth.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthModelRequest } from '../../models/auth.model';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../store/auth/auth.actions';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterModule]
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required]), // Added username control
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });
  showPassword = false;
  errorMessage = '';
  private returnUrl: string = '/dashboard';

  // NgRx Observables
  isLoading$: Observable<boolean>;
  error$: Observable<string | null>;
  isAuthenticated$: Observable<boolean>;

  constructor(
    private loginService: LoginService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private store: Store
  ) {
    this.initializeForm();
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
    
    // Initialize observables from store
    this.isLoading$ = this.loginService.loading$;
    this.error$ = this.loginService.error$;
    this.isAuthenticated$ = this.loginService.isAuthenticated$;
  }

  ngOnInit(): void {
    // Subscribe to authentication state to redirect on successful login
    this.isAuthenticated$.subscribe(isAuth => {
      if (isAuth) {
        this.router.navigate([this.returnUrl]);
      }
    });
  }

  initializeForm() {
    this.loginForm = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)])
    });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

navigateToForgotPassword(event?: Event){
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  console.log('🚀 Navigating to forget password');
  // ✅ CHANGE THIS LINE - Add /login prefix
  this.router.navigate(['/login/forgetpassword']).then(
    success => console.log('✅ Navigation success:', success),
    error => console.error('❌ Navigation error:', error)
  );
}
  onLogin() {
    if (this.loginForm.invalid) {
      return;
    }

    const credentials: AuthModelRequest = {
      username: this.loginForm.value.username,
      password: this.loginForm.value.password
    };

    // Dispatch login action to NgRx store (service method now returns void)
    this.loginService.login(credentials);
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }

    navigateToSignUp() {
       debugger;
    console.log('🚀 Navigating to sign up');
    this.router.navigate(['/login/signup']).then(
      success => console.log('✅ Navigation success:', success),
      error => console.error('❌ Navigation error:', error)
    );
  }

}