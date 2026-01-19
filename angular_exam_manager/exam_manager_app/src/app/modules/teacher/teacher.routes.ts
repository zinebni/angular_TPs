import { Routes } from '@angular/router';
import { MySupervisionsComponent } from './my-supervisions.component';
import { TeacherDashboardComponent } from './teacher-dashboard.component';

/**
 * Routes du module Teacher avec route enfant
 */
export const TEACHER_ROUTES: Routes = [
  {
    path: '',
    component: TeacherDashboardComponent,
    children: [
      {
        path: 'my-supervisions',
        component: MySupervisionsComponent
      }
    ]
  }
];
