// src/app/app.routes.ts
import { Routes } from '@angular/router';

// Si no tienes otros componentes, solo deja las rutas del CRM
export const routes: Routes = [
  { 
    path: 'crm', 
    loadComponent: () => import('./components/crm-dashboard/crm-dashboard').then(m => m.CrmDashboardComponent)
  },
  { 
    path: 'clients', 
    loadComponent: () => import('./components/crm-dashboard/crm-dashboard').then(m => m.CrmDashboardComponent)
  },
  { path: '', redirectTo: '/crm', pathMatch: 'full' },
  { path: '**', redirectTo: '/crm' }
];