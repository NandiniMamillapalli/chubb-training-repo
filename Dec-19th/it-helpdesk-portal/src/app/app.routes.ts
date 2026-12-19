import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';
import { ticketResolver } from './ticket-resolver';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.Home)
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(m => m.Login)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'tickets' },
      {
        path: 'tickets',
        loadComponent: () => import('./tickets/tickets').then(m => m.Tickets)
      },
      {
        path: 'tickets/:id',
        loadComponent: () => import('./ticket-details/ticket-details').then(m => m.TicketDetails),
        resolve: { ticket: ticketResolver }
      },
      {
        path: 'summary',
        loadComponent: () => import('./summary/summary').then(m => m.Summary)
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./admin/admin').then(m => m.Admin)
  },
  {
    path: 'access-denied',
    loadComponent: () => import('./access-denied/access-denied').then(m => m.AccessDenied)
  },
  { path: '**', redirectTo: '' }
];
