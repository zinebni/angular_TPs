import { Routes } from '@angular/router';
import { UnsavedChangesGuard } from '../../guards/unsaved-changes.guard';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { AssignInvigilatorsComponent } from './assign-invigilators.component';
import { AssignRoomsComponent } from './assign-rooms.component';
import { ManageExamsComponent } from './manage-exams.component';

/**
 * Routes du module Admin (lazy loaded)
 */
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminDashboardComponent,
    children: [
      {
        path: 'manage-exams',
        component: ManageExamsComponent,
        canDeactivate: [UnsavedChangesGuard]
      },
      {
        path: 'assign-rooms',
        component: AssignRoomsComponent
      },
      {
        path: 'assign-invigilators',
        component: AssignInvigilatorsComponent
      }
    ]
  }
];
