import { Routes } from '@angular/router';
import { ExamDetailsComponent } from './components/exam-details/exam-details.component';
import { ExamListComponent } from './components/exam-list/exam-list.component';
import { HomeComponent } from './components/home/home.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { AdminGuard } from './guards/admin.guard';
import { AuthGuard } from './guards/auth.guard';

/**
 * Configuration des routes principales de l'application
 * - Utilise lazy loading pour AdminModule (loadChildren)
 * - Protège les routes avec des guards (AuthGuard, AdminGuard)
 * - Route enfant dans TeacherModule
 */
export const routes: Routes = [
  // Redirection par défaut vers /home
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },

  // Route publique - Page d'accueil
  {
    path: 'home',
    component: HomeComponent
  },

  // Routes publiques - Liste et détails des examens
  {
    path: 'exams',
    component: ExamListComponent
  },
  {
    path: 'exams/:id',
    component: ExamDetailsComponent
  },

  // Zone Enseignant - Protégée par AuthGuard
  // Charge les routes depuis teacher.routes.ts
  {
    path: 'teacher',
    loadChildren: () => import('./modules/teacher/teacher.routes').then(m => m.TEACHER_ROUTES),
    canActivate: [AuthGuard]
  },

  // Zone Administration - Lazy Loading avec AdminGuard
  // Le module ne sera chargé que si l'utilisateur a le rôle ADMIN
  // Utilise canActivate et canLoad pour une double protection
  {
    path: 'admin',
    loadChildren: () => import('./modules/admin/admin.routes').then(m => m.ADMIN_ROUTES),
    canActivate: [AdminGuard],
    canLoad: [AdminGuard]
  },

  // Route 404 - Page non trouvée
  {
    path: '404',
    component: NotFoundComponent
  },

  // Wildcard - Redirige toute route inconnue vers 404
  {
    path: '**',
    redirectTo: '/404'
  }
];
