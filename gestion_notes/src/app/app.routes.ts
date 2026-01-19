import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { roleGuard } from '@core/guards/role.guard';
import { UserRole } from '@models/user.model';

/**
 * Configuration des routes de l'application
 * Utilise le lazy loading pour optimiser les performances
 * Toutes les routes sont protégées par des guards
 */
export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component')
      .then(m => m.LoginComponent)
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./features/auth/unauthorized/unauthorized.component')
      .then(m => m.UnauthorizedComponent)
  },
  {
    path: '',
    loadComponent: () => import('./layout/main-layout/main-layout.component')
      .then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component')
          .then(m => m.DashboardComponent),
        canActivate: [authGuard]
      },
      // Routes Admin uniquement
      {
        path: 'students',
        canActivate: [roleGuard],
        data: { roles: [UserRole.ADMIN] },
        children: [
          {
            path: '',
            loadComponent: () => import('./features/students/students-list/students-list.component')
              .then(m => m.StudentsListComponent)
          },
          {
            path: ':id',
            loadComponent: () => import('./features/students/student-detail/student-detail.component')
              .then(m => m.StudentDetailComponent)
          }
        ]
      },
      {
        path: 'modules',
        loadComponent: () => import('./features/students/students-list/students-list.component')
          .then(m => m.StudentsListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.ADMIN] }
      },
      {
        path: 'controls',
        loadComponent: () => import('./features/students/students-list/students-list.component')
          .then(m => m.StudentsListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.ADMIN] }
      },
      // Routes Étudiant uniquement
      {
        path: 'my-grades',
        loadComponent: () => import('./features/students/my-grades/my-grades.component')
          .then(m => m.MyGradesComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.STUDENT] }
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];

