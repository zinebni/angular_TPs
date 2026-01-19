import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CanComponentDeactivate } from '../../guards/unsaved-changes.guard';
import { Exam } from '../../models';
import { ExamDataService } from '../../services/exam-data.service';
import { NotificationService } from '../../services/notification.service';
import { ExamDatePipe } from '../../shared/pipes/exam-date.pipe';

/**
 * Composant de gestion CRUD des examens
 * Implémente CanComponentDeactivate pour le guard UnsavedChangesGuard
 * Utilise ngOnInit et ngOnDestroy pour gérer le cycle de vie
 */
@Component({
  selector: 'app-manage-exams',
  standalone: true,
  imports: [CommonModule, FormsModule, ExamDatePipe],
  template: `
    <div class="manage-exams">
      <h2>📋 Gestion des Examens</h2>

      <!-- Formulaire de création/édition -->
      <div class="exam-form">
        <h3>{{ editingExam ? 'Modifier l\'examen' : 'Créer un nouvel examen' }}</h3>
        
        <form (ngSubmit)="saveExam()">
          <div class="form-row">
            <div class="form-group">
              <label for="module">Module *</label>
              <input
                type="text"
                id="module"
                [(ngModel)]="formData.module"
                name="module"
                (ngModelChange)="markAsModified()"
                required
                class="form-control"
              />
            </div>

            <div class="form-group">
              <label for="date">Date *</label>
              <input
                type="date"
                id="date"
                [(ngModel)]="formData.dateString"
                name="date"
                (ngModelChange)="markAsModified()"
                required
                class="form-control"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="startTime">Heure de début *</label>
              <input
                type="time"
                id="startTime"
                [(ngModel)]="formData.startTime"
                name="startTime"
                (ngModelChange)="markAsModified()"
                required
                class="form-control"
              />
            </div>

            <div class="form-group">
              <label for="endTime">Heure de fin *</label>
              <input
                type="time"
                id="endTime"
                [(ngModel)]="formData.endTime"
                name="endTime"
                (ngModelChange)="markAsModified()"
                required
                class="form-control"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="roomId">Salle *</label>
              <input
                type="text"
                id="roomId"
                [(ngModel)]="formData.roomId"
                name="roomId"
                (ngModelChange)="markAsModified()"
                required
                class="form-control"
              />
            </div>

            <div class="form-group">
              <label for="studentCount">Nombre d'étudiants *</label>
              <input
                type="number"
                id="studentCount"
                [(ngModel)]="formData.studentCount"
                name="studentCount"
                (ngModelChange)="markAsModified()"
                required
                min="1"
                class="form-control"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="description">Description</label>
            <textarea
              id="description"
              [(ngModel)]="formData.description"
              name="description"
              (ngModelChange)="markAsModified()"
              rows="3"
              class="form-control"
            ></textarea>
          </div>

          @if (hasUnsavedChanges) {
            <div class="unsaved-notice">
              ⚠️ Modifications non sauvegardées
            </div>
          }

          <div class="form-actions">
            <button type="submit" class="btn btn-primary">
              {{ editingExam ? '💾 Mettre à jour' : '➕ Créer' }}
            </button>
            @if (editingExam) {
              <button type="button" (click)="cancelEdit()" class="btn btn-secondary">
                Annuler
              </button>
            }
            <button type="button" (click)="resetForm()" class="btn btn-outline">
              🔄 Réinitialiser
            </button>
          </div>
        </form>
      </div>

      <!-- Liste des examens -->
      <div class="exams-list">
        <h3>Liste des examens ({{ exams.length }})</h3>

        @if (loading) {
          <div class="loading">Chargement...</div>
        }

        @if (exams.length === 0 && !loading) {
          <div class="no-exams">Aucun examen trouvé</div>
        }

        @if (exams.length > 0) {
          <div class="table-container">
            <table class="exams-table">
              <thead>
                <tr>
                  <th>Module</th>
                  <th>Date</th>
                  <th>Horaire</th>
                  <th>Salle</th>
                  <th>Étudiants</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (exam of exams; track exam.id) {
                  <tr [class.editing]="editingExam?.id === exam.id">
                    <td>{{ exam.module }}</td>
                    <td>{{ exam.date | examDate }}</td>
                    <td>{{ exam.startTime }} - {{ exam.endTime }}</td>
                    <td>{{ exam.roomId }}</td>
                    <td>{{ exam.studentCount }}</td>
                    <td class="actions">
                      <button (click)="editExam(exam)" class="btn-edit" title="Modifier">
                        ✏️
                      </button>
                      <button (click)="deleteExam(exam.id)" class="btn-delete" title="Supprimer">
                        🗑️
                      </button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .manage-exams {
      padding: 20px;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .exam-form {
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 40px;
    }

    .exam-form h3 {
      color: #34495e;
      margin-bottom: 25px;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 20px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .form-group label {
      font-weight: 500;
      color: #34495e;
    }

    .form-control {
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      transition: border-color 0.3s;
    }

    .form-control:focus {
      outline: none;
      border-color: #3498db;
    }

    .unsaved-notice {
      background: #fff3cd;
      color: #856404;
      padding: 12px;
      border-radius: 4px;
      margin-bottom: 15px;
      border-left: 4px solid #ffc107;
    }

    .form-actions {
      display: flex;
      gap: 10px;
      margin-top: 20px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-primary {
      background: #27ae60;
      color: white;
    }

    .btn-primary:hover {
      background: #229954;
    }

    .btn-secondary {
      background: #95a5a6;
      color: white;
    }

    .btn-secondary:hover {
      background: #7f8c8d;
    }

    .btn-outline {
      background: white;
      color: #7f8c8d;
      border: 2px solid #bdc3c7;
    }

    .btn-outline:hover {
      background: #ecf0f1;
    }

    .exams-list h3 {
      color: #34495e;
      margin-bottom: 20px;
    }

    .loading, .no-exams {
      text-align: center;
      padding: 40px;
      color: #7f8c8d;
    }

    .table-container {
      overflow-x: auto;
    }

    .exams-table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .exams-table th {
      background: #34495e;
      color: white;
      padding: 15px;
      text-align: left;
      font-weight: 500;
    }

    .exams-table td {
      padding: 12px 15px;
      border-bottom: 1px solid #ecf0f1;
    }

    .exams-table tr:hover {
      background: #f8f9fa;
    }

    .exams-table tr.editing {
      background: #fff3cd;
    }

    .actions {
      display: flex;
      gap: 8px;
    }

    .btn-edit, .btn-delete {
      padding: 6px 10px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      transition: transform 0.2s;
    }

    .btn-edit:hover, .btn-delete:hover {
      transform: scale(1.1);
    }

    .btn-edit {
      background: #3498db;
    }

    .btn-delete {
      background: #e74c3c;
    }
  `]
})
export class ManageExamsComponent implements OnInit, OnDestroy, CanComponentDeactivate {
  exams: Exam[] = [];
  loading = false;
  editingExam: Exam | null = null;
  hasUnsavedChanges = false;

  // Données du formulaire
  formData = {
    module: '',
    dateString: '',
    startTime: '',
    endTime: '',
    roomId: '',
    studentCount: 0,
    description: ''
  };

  private destroy$ = new Subject<void>();

  constructor(
    private examDataService: ExamDataService,
    private notificationService: NotificationService
  ) {}

  /**
   * Lifecycle Hook: ngOnInit
   * Charge la liste des examens
   */
  ngOnInit(): void {
    console.log('ManageExamsComponent: ngOnInit called');
    this.loadExams();
  }

  /**
   * Lifecycle Hook: ngOnDestroy
   * Nettoie les abonnements
   */
  ngOnDestroy(): void {
    console.log('ManageExamsComponent: ngOnDestroy called - Cleaning up subscriptions');
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Implémentation de CanComponentDeactivate
   * Utilisé par le guard UnsavedChangesGuard
   */
  canDeactivate(): boolean {
    return !this.hasUnsavedChanges;
  }

  /**
   * Charge tous les examens
   */
  loadExams(): void {
    this.loading = true;
    this.examDataService.getExams()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (exams) => {
          this.exams = exams;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading exams:', err);
          this.notificationService.error('Erreur lors du chargement des examens');
          this.loading = false;
        }
      });
  }

  /**
   * Marque le formulaire comme modifié
   */
  markAsModified(): void {
    this.hasUnsavedChanges = true;
  }

  /**
   * Sauvegarde l'examen (création ou mise à jour)
   */
  saveExam(): void {
    if (!this.formData.module || !this.formData.dateString || !this.formData.startTime || 
        !this.formData.endTime || !this.formData.roomId || !this.formData.studentCount) {
      this.notificationService.warning('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const examData: Exam = {
      id: this.editingExam?.id || '',
      module: this.formData.module,
      date: new Date(this.formData.dateString),
      startTime: this.formData.startTime,
      endTime: this.formData.endTime,
      roomId: this.formData.roomId,
      studentCount: this.formData.studentCount,
      invigilatorIds: this.editingExam?.invigilatorIds || [],
      description: this.formData.description
    };

    const operation$ = this.editingExam
      ? this.examDataService.updateExam(examData)
      : this.examDataService.createExam(examData);

    operation$.pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.notificationService.success(
          this.editingExam ? 'Examen mis à jour avec succès' : 'Examen créé avec succès'
        );
        this.hasUnsavedChanges = false;
        this.resetForm();
        this.loadExams();
      },
      error: (err) => {
        console.error('Error saving exam:', err);
        this.notificationService.error('Erreur lors de la sauvegarde');
      }
    });
  }

  /**
   * Prépare le formulaire pour éditer un examen
   */
  editExam(exam: Exam): void {
    this.editingExam = exam;
    this.formData = {
      module: exam.module,
      dateString: new Date(exam.date).toISOString().split('T')[0],
      startTime: exam.startTime,
      endTime: exam.endTime,
      roomId: exam.roomId,
      studentCount: exam.studentCount,
      description: exam.description || ''
    };
    this.hasUnsavedChanges = false;
    
    // Scroll vers le formulaire
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Supprime un examen
   */
  deleteExam(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet examen ?')) {
      this.examDataService.deleteExam(id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.notificationService.success('Examen supprimé avec succès');
            this.loadExams();
          },
          error: (err) => {
            console.error('Error deleting exam:', err);
            this.notificationService.error('Erreur lors de la suppression');
          }
        });
    }
  }

  /**
   * Annule l'édition
   */
  cancelEdit(): void {
    if (!this.hasUnsavedChanges || confirm('Annuler les modifications ?')) {
      this.resetForm();
    }
  }

  /**
   * Réinitialise le formulaire
   */
  resetForm(): void {
    this.editingExam = null;
    this.formData = {
      module: '',
      dateString: '',
      startTime: '',
      endTime: '',
      roomId: '',
      studentCount: 0,
      description: ''
    };
    this.hasUnsavedChanges = false;
  }
}
