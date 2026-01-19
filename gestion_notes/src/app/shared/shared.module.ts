import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Material Modules
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatSortModule } from '@angular/material/sort';

// Pipes
import { GradeColorPipe, GradeStatusPipe } from './pipes/grade-color.pipe';
import { AveragePipe, RoundNumberPipe } from './pipes/average.pipe';

// Directives
import { HighlightBestDirective } from './directives/highlight-best.directive';
import { GradeHighlightDirective } from './directives/grade-highlight.directive';

// Components
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';

/**
 * SharedModule - Module pour les composants, pipes et directives réutilisables
 * Ce module peut être importé dans tous les feature modules
 */
@NgModule({
  imports: [
    CommonModule,
    // Material Modules
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatSnackBarModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatBadgeModule,
    MatTooltipModule,
    MatMenuModule,
    MatSortModule,
    // Standalone components, pipes, directives
    GradeColorPipe,
    GradeStatusPipe,
    AveragePipe,
    RoundNumberPipe,
    HighlightBestDirective,
    GradeHighlightDirective,
    ConfirmDialogComponent,
    LoadingSpinnerComponent
  ],
  exports: [
    CommonModule,
    // Material Modules
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatSnackBarModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatBadgeModule,
    MatTooltipModule,
    MatMenuModule,
    MatSortModule,
    // Pipes
    GradeColorPipe,
    GradeStatusPipe,
    AveragePipe,
    RoundNumberPipe,
    // Directives
    HighlightBestDirective,
    GradeHighlightDirective,
    // Components
    ConfirmDialogComponent,
    LoadingSpinnerComponent
  ]
})
export class SharedModule {}

