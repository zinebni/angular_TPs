import { Routes } from '@angular/router';

/**
 * Configuration des routes de l'application
 * - /admin : Dashboard administrateur
 * - /admin/form/new : Création de formulaire
 * - /admin/form/:id/edit : Édition de formulaire
 * - /admin/form/:id/responses : Consultation des réponses
 * - /admin/stats : Statistiques
 * - /form/:id : Formulaire public pour les utilisateurs
 */
export const routes: Routes = [
  {
    // Redirection de la racine vers le dashboard admin, full = correspond à la racine exactement
    path: '',
    redirectTo: '/admin',
    pathMatch: 'full'
  },
  {
    // Dashboard administrateur, loadComponent = charge le composant de manière asynchrone
    path: 'admin',
    loadComponent: () => import('./admin/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'admin/form/new',
    loadComponent: () => import('./admin/form-builder/form-builder.component').then(m => m.FormBuilderComponent)
  },
  {
    path: 'admin/form/:id/edit',
    loadComponent: () => import('./admin/form-editor/form-editor.component').then(m => m.FormEditorComponent)
  },
  {
    path: 'admin/form/:id/responses',
    loadComponent: () => import('./admin/form-responses/form-responses.component').then(m => m.FormResponsesComponent)
  },
  {
    path: 'admin/stats',
    loadComponent: () => import('./admin/form-stats/form-stats.component').then(m => m.FormStatsComponent)
  },
  {
    path: 'form/:id',
    loadComponent: () => import('./user/form-viewer/form-viewer.component').then(m => m.FormViewerComponent)
  },
  {
    // Route par défaut
    path: '**',
    redirectTo: '/admin'
  }
];
