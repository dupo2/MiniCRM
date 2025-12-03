import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth.component';
import { CompaniesComponent } from './components/companies/companies.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/companies', pathMatch: 'full' },
  { path: 'auth', component: AuthComponent },
  { 
    path: 'companies', 
    component: CompaniesComponent,
    canActivate: [authGuard] // Apsaugome maršrutą
  }
];