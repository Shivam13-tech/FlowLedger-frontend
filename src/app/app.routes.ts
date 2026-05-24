import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },

  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.authRoutes),
  },

  // ✅ PROTECTED SHELL
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/shell/shell.component').then((m) => m.ShellComponent),

    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },

      {
        path: 'expenses',
        loadComponent: () =>
          import('./features/expenses/expense.component').then((m) => m.ExpensesComponent),
      },

      {
        path: 'approvals',
        loadComponent: () =>
          import('./features/approvals/approvals.component').then((m) => m.ApprovalsComponent),
      },

      {
        path: 'budgets',
        loadComponent: () =>
          import('./features/budgets/budget.component').then((m) => m.BudgetsComponent),
      },

      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/user.component').then((m) => m.UsersComponent),
      },

      {
        path: 'departments',
        loadComponent: () =>
          import('./features/departments/department.component').then((m) => m.DepartmentsComponent),
      },

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },

  {
    path: '**',
    redirectTo: 'auth/login',
  },
];
