import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pregled' },
  {
    path: 'pregled',
    title: 'Pregled | Osebne finance',
    loadComponent: () => import('./dashboard/dashboard').then((module) => module.Dashboard),
  },
  {
    path: 'analitika',
    title: 'Analitika | Osebne finance',
    loadComponent: () => import('./analytics/analytics').then(module => module.Analytics),
  },
  {
    path: 'transakcije',
    title: 'Transakcije | Osebne finance',
    loadComponent: () =>
      import('./transactions/transactions').then((module) => module.Transactions),
  },
  {
    path: 'proracuni',
    title: 'Proračuni | Osebne finance',
    loadComponent: () => import('./budgets/budgets').then((module) => module.Budgets),
  },
  {
    path: 'banka',
    title: 'Bančno stanje | Osebne finance',
    loadComponent: () => import('./bank/bank').then(module => module.Bank),
  },
  {
    path: 'vlaganje',
    title: 'Načrt vlaganja | Osebne finance',
    loadComponent: () => import('./investing/investing').then(module => module.Investing),
  },
  {
    path: 'cilji',
    title: 'Cilji | Osebne finance',
    loadComponent: () => import('./goals/goals').then((module) => module.Goals),
  },
  {
    path: 'o-aplikaciji',
    title: 'O aplikaciji | Osebne finance',
    loadComponent: () => import('./about/about').then((module) => module.About),
  },
  {
    path: 'prijava',
    title: 'Prijava | Osebne finance',
    loadComponent: () => import('./login/login').then((module) => module.Login),
  },
  {
    path: 'registracija',
    title: 'Registracija | Osebne finance',
    loadComponent: () => import('./register/register').then((module) => module.Register),
  },
  { path: '**', redirectTo: 'pregled' },
];
