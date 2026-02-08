import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { AuthGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login/login.component';
import { ForgetpasswordComponent } from './auth/forgetpassword/forgetpassword.component';
import { SignupComponent } from './auth/signup/signup.component';
import { Test } from './test/test';

export const routes: Routes = [

  {path:'test',component:Test},
  //  Direct routes instead of lazy loading
  { path: 'login', component: LoginComponent },
  { path: 'login/forgetpassword', component: ForgetpasswordComponent },
  { path: 'login/signup', component: SignupComponent },
    
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard], // ✅ Only protects these children
    children: [
      // { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // ✅ Add default redirect
      { path: 'dashboard', loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule) },
      { path: 'usermaintenance', loadChildren: () => import('./usermaintenance/usermaintenance.module').then(m => m.UserMaintenanceModule) },
      { path: 'reports', loadChildren: () => import('./reports/reports.module').then(m => m.ReportsModule) },
      { path: 'analytics', loadChildren: () => import('./analytics/analytics.module').then(m => m.AnalyticsModule) },
      { path: 'profile', loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule) },
      { path: 'settings', loadChildren: () => import('./settings/settings.module').then(m => m.SettingsModule) },
      { path: 'notifications', loadChildren: () => import('./notifications/notifications.module').then(m => m.NotificationsModule) },
      { path: 'help', loadChildren: () => import('./help/help.module').then(m => m.HelpModule) },
    ]
  },
  // { path: '**', redirectTo: 'login' }
  { path: '**', redirectTo: 'test' }
];