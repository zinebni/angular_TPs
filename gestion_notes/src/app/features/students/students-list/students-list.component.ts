import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SharedModule } from '@shared/shared.module';
import { Student, StudentStats } from '@models/student.model';
import { StudentService } from '@core/services/student.service';
import { ConfirmDialogComponent } from '@shared/components/confirm-dialog/confirm-dialog.component';
import { StudentFormDialogComponent } from '../student-form-dialog/student-form-dialog.component';

/**
 * Composant de liste des étudiants
 * Affiche tous les étudiants avec leurs statistiques
 * Permet d'ajouter, modifier et supprimer des étudiants (admin uniquement)
 */
@Component({
  selector: 'app-students-list',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './students-list.component.html',
  styleUrls: ['./students-list.component.scss']
})
export class StudentsListComponent implements OnInit {
  students$!: Observable<Student[]>;
  displayedColumns: string[] = ['name', 'email', 'registrationNumber', 'modules', 'average', 'actions'];
  studentsWithStats$!: Observable<Array<{ student: Student; stats: StudentStats | undefined }>>;

  constructor(
    private studentService: StudentService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  /**
   * Charge la liste des étudiants avec leurs statistiques
   */
  loadStudents(): void {
    this.students$ = this.studentService.getAll();
    
    this.studentsWithStats$ = this.students$.pipe(
      map(students => {
        return students.map(student => {
          let stats: StudentStats | undefined;
          this.studentService.getStudentStats(student.id).subscribe(s => stats = s);
          return { student, stats };
        });
      })
    );
  }

  /**
   * Ouvre le dialogue pour ajouter un étudiant
   */
  openAddDialog(): void {
    const dialogRef = this.dialog.open(StudentFormDialogComponent, {
      width: '600px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.studentService.create(result).subscribe({
          next: () => {
            this.showSuccess('Étudiant ajouté avec succès');
            this.loadStudents();
          },
          error: () => this.showError('Erreur lors de l\'ajout de l\'étudiant')
        });
      }
    });
  }

  /**
   * Ouvre le dialogue pour modifier un étudiant
   */
  openEditDialog(student: Student): void {
    const dialogRef = this.dialog.open(StudentFormDialogComponent, {
      width: '600px',
      data: { mode: 'edit', student }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.studentService.update(student.id, result).subscribe({
          next: () => {
            this.showSuccess('Étudiant modifié avec succès');
            this.loadStudents();
          },
          error: () => this.showError('Erreur lors de la modification de l\'étudiant')
        });
      }
    });
  }

  /**
   * Supprime un étudiant après confirmation
   */
  deleteStudent(student: Student): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Confirmer la suppression',
        message: `Êtes-vous sûr de vouloir supprimer l'étudiant ${student.name} ?`,
        confirmText: 'Supprimer',
        cancelText: 'Annuler'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.studentService.delete(student.id).subscribe({
          next: () => {
            this.showSuccess('Étudiant supprimé avec succès');
            this.loadStudents();
          },
          error: () => this.showError('Erreur lors de la suppression de l\'étudiant')
        });
      }
    });
  }

  /**
   * Navigue vers les détails d'un étudiant
   */
  viewDetails(student: Student): void {
    this.router.navigate(['/students', student.id]);
  }

  /**
   * Affiche un message de succès
   */
  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }

  /**
   * Affiche un message d'erreur
   */
  private showError(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['error-snackbar']
    });
  }
}

