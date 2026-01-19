import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NotificationComponent } from './components/notification.component';
import { ExamDatePipe } from './pipes/exam-date.pipe';

/**
 * Module partagé contenant les composants et pipes réutilisables
 */
@NgModule({
  imports: [
    CommonModule,
    NotificationComponent,
    ExamDatePipe
  ],
  exports: [
    NotificationComponent,
    ExamDatePipe
  ]
})
export class SharedModule { }
