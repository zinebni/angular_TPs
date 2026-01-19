import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Exam, Invigilator } from '../../models';
import { ExamDataService } from '../../services/exam-data.service';
import { NotificationService } from '../../services/notification.service';
import { ExamDatePipe } from '../../shared/pipes/exam-date.pipe';

/**
 * Composant pour assigner des surveillants aux examens
 * Utilise ngOnInit et ngOnDestroy
 */
@Component({
  selector: 'app-assign-invigilators',
  standalone: true,
  imports: [CommonModule, FormsModule, ExamDatePipe],
  template: `
    <div class="assign-invigilators">
      <h2>👥 Attribution des Surveillants</h2>
      <p class="subtitle">Assignez des surveillants aux examens</p>

      @if (loading) {
        <div class="loading">Chargement...</div>
      }

      <div class="content-grid">
        <!-- Liste des examens -->
        <div class="exams-section">
          <h3>Examens</h3>
          <div class="items-list">
            @for (exam of exams; track exam.id) {
              <div 
                class="exam-item"
                [class.selected]="selectedExam?.id === exam.id"
                (click)="selectExam(exam)">
                <h4>{{ exam.module }}</h4>
                <p>📅 {{ exam.date | examDate }}</p>
                <p>🕐 {{ exam.startTime }} - {{ exam.endTime }}</p>
                <div class="invigilators-count">
                  <span class="count">👁️ {{ exam.invigilatorIds.length }} surveillant(s)</span>
                  @if (exam.invigilatorIds.length === 0) {
                    <span class="badge-warning">Non assigné</span>
                  }
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Gestion des surveillants -->
        <div class="invigilators-section">
          <h3>Surveillants</h3>
          
          @if (selectedExam) {
            <div class="selected-info">
              <p><strong>Examen sélectionné:</strong></p>
              <p>{{ selectedExam.module }}</p>
              
              <!-- Surveillants actuels -->
              @if (currentInvigilators.length > 0) {
                <div class="current-list">
                  <p class="section-title">Surveillants assignés:</p>
                  @for (inv of currentInvigilators; track inv.id) {
                    <div class="assigned-invigilator">
                      <span>{{ inv.firstName }} {{ inv.lastName }}</span>
                      <button 
                        (click)="removeInvigilator(inv.id)"
                        class="btn-remove"
                        title="Retirer">
                        ✗
                      </button>
                    </div>
                  }
                </div>
              } @else {
                <p class="no-invigilators">Aucun surveillant assigné</p>
              }
            </div>

            <!-- Filtre par disponibilité -->
            <div class="filter">
              <label>
                <input 
                  type="checkbox" 
                  [(ngModel)]="showOnlyAvailable"
                  (ngModelChange)="filterInvigilators()">
                Afficher seulement les disponibles
              </label>
            </div>

            <!-- Liste de tous les surveillants -->
            <div class="items-list">
              @for (inv of filteredInvigilators; track inv.id) {
                <div 
                  class="invigilator-item"
                  [class.assigned]="isAssigned(inv.id)"
                  [class.unavailable]="!inv.available"
                  (click)="toggleInvigilator(inv.id)">
                  <div class="invigilator-info">
                    <h4>{{ inv.firstName }} {{ inv.lastName }}</h4>
                    <p>📧 {{ inv.email }}</p>
                    <p>🏢 {{ inv.department }}</p>
                    <p [class.available]="inv.available" [class.unavailable-text]="!inv.available">
                      {{ inv.available ? '✓ Disponible' : '✗ Non disponible' }}
                    </p>
                  </div>
                  @if (isAssigned(inv.id)) {
                    <span class="badge-assigned">Assigné ✓</span>
                  }
                </div>
              }
              
              @if (filteredInvigilators.length === 0) {
                <div class="no-results">
                  Aucun surveillant ne correspond aux critères
                </div>
              }
            </div>
          } @else {
            <div class="no-selection">
              Sélectionnez un examen pour gérer les surveillants
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .assign-invigilators {
      padding: 20px;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .subtitle {
      color: #7f8c8d;
      margin-bottom: 30px;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #7f8c8d;
    }

    .content-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
    }

    @media (max-width: 1024px) {
      .content-grid {
        grid-template-columns: 1fr;
      }
    }

    .exams-section, .invigilators-section {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    h3 {
      color: #34495e;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 2px solid #ecf0f1;
    }

    .selected-info {
      background: #e8f5e9;
      padding: 15px;
      border-radius: 4px;
      margin-bottom: 20px;
      border-left: 4px solid #27ae60;
    }

    .selected-info strong {
      color: #27ae60;
    }

    .current-list {
      margin-top: 15px;
    }

    .section-title {
      font-weight: bold;
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .assigned-invigilator {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      background: white;
      border-radius: 4px;
      margin-bottom: 5px;
    }

    .btn-remove {
      background: #e74c3c;
      color: white;
      border: none;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .btn-remove:hover {
      transform: scale(1.1);
    }

    .no-invigilators {
      color: #7f8c8d;
      font-style: italic;
      margin-top: 10px;
    }

    .filter {
      margin-bottom: 20px;
      padding: 10px;
      background: #f8f9fa;
      border-radius: 4px;
    }

    .filter label {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .items-list {
      max-height: 500px;
      overflow-y: auto;
    }

    .exam-item, .invigilator-item {
      padding: 15px;
      margin-bottom: 15px;
      border: 2px solid #ecf0f1;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .exam-item:hover, .invigilator-item:hover {
      border-color: #3498db;
      box-shadow: 0 2px 4px rgba(52, 152, 219, 0.2);
    }

    .exam-item.selected {
      border-color: #27ae60;
      background: #e8f5e9;
    }

    .invigilator-item.assigned {
      border-color: #27ae60;
      background: #e8f5e9;
    }

    .invigilator-item.unavailable {
      opacity: 0.6;
    }

    .exam-item h4, .invigilator-item h4 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .exam-item p, .invigilator-item p {
      margin: 5px 0;
      color: #34495e;
      font-size: 0.95em;
    }

    .invigilators-count {
      margin-top: 10px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .count {
      font-weight: bold;
      color: #2c3e50;
    }

    .badge-warning, .badge-assigned {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 0.85em;
    }

    .badge-warning {
      background: #ffc107;
      color: #856404;
    }

    .badge-assigned {
      background: #27ae60;
      color: white;
    }

    .invigilator-info {
      flex: 1;
    }

    .available {
      color: #27ae60;
      font-weight: bold;
    }

    .unavailable-text {
      color: #e74c3c;
      font-weight: bold;
    }

    .no-selection, .no-results {
      text-align: center;
      padding: 60px 20px;
      color: #7f8c8d;
      font-style: italic;
    }
  `]
})
export class AssignInvigilatorsComponent implements OnInit, OnDestroy {
  exams: Exam[] = [];
  invigilators: Invigilator[] = [];
  filteredInvigilators: Invigilator[] = [];
  selectedExam: Exam | null = null;
  currentInvigilators: Invigilator[] = [];
  loading = false;
  showOnlyAvailable = false;

  private destroy$ = new Subject<void>();

  constructor(
    private examDataService: ExamDataService,
    private notificationService: NotificationService
  ) {}

  /**
   * Lifecycle Hook: ngOnInit
   * Charge les examens et les surveillants
   */
  ngOnInit(): void {
    console.log('AssignInvigilatorsComponent: ngOnInit called');
    this.loadData();
  }

  /**
   * Lifecycle Hook: ngOnDestroy
   * Nettoie les abonnements
   */
  ngOnDestroy(): void {
    console.log('AssignInvigilatorsComponent: ngOnDestroy called - Cleaning up subscriptions');
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge les données (examens et surveillants)
   */
  loadData(): void {
    this.loading = true;

    // Charger les examens
    this.examDataService.getExams()
      .pipe(takeUntil(this.destroy$))
      .subscribe(exams => {
        this.exams = exams;
      });

    // Charger les surveillants
    this.examDataService.getInvigilators()
      .pipe(takeUntil(this.destroy$))
      .subscribe(invigilators => {
        this.invigilators = invigilators;
        this.filterInvigilators();
        this.loading = false;
      });
  }

  /**
   * Sélectionne un examen
   */
  selectExam(exam: Exam): void {
    this.selectedExam = exam;
    console.log('Selected exam:', exam.module);
    this.updateCurrentInvigilators();
  }

  /**
   * Met à jour la liste des surveillants actuellement assignés
   */
  updateCurrentInvigilators(): void {
    if (!this.selectedExam) {
      this.currentInvigilators = [];
      return;
    }

    this.currentInvigilators = this.invigilators.filter(inv =>
      this.selectedExam!.invigilatorIds.includes(inv.id)
    );
  }

  /**
   * Filtre les surveillants selon les critères
   */
  filterInvigilators(): void {
    if (this.showOnlyAvailable) {
      this.filteredInvigilators = this.invigilators.filter(inv => inv.available);
    } else {
      this.filteredInvigilators = [...this.invigilators];
    }
  }

  /**
   * Vérifie si un surveillant est assigné à l'examen sélectionné
   */
  isAssigned(invigilatorId: string): boolean {
    return this.selectedExam?.invigilatorIds.includes(invigilatorId) || false;
  }

  /**
   * Bascule l'assignation d'un surveillant
   */
  toggleInvigilator(invigilatorId: string): void {
    if (!this.selectedExam) return;

    const isCurrentlyAssigned = this.isAssigned(invigilatorId);
    let updatedIds: string[];

    if (isCurrentlyAssigned) {
      // Retirer le surveillant
      updatedIds = this.selectedExam.invigilatorIds.filter(id => id !== invigilatorId);
    } else {
      // Ajouter le surveillant
      updatedIds = [...this.selectedExam.invigilatorIds, invigilatorId];
    }

    this.updateExamInvigilators(updatedIds);
  }

  /**
   * Retire un surveillant de l'examen
   */
  removeInvigilator(invigilatorId: string): void {
    if (!this.selectedExam) return;

    const updatedIds = this.selectedExam.invigilatorIds.filter(id => id !== invigilatorId);
    this.updateExamInvigilators(updatedIds);
  }

  /**
   * Met à jour les surveillants d'un examen
   */
  private updateExamInvigilators(invigilatorIds: string[]): void {
    if (!this.selectedExam) return;

    const updatedExam = { ...this.selectedExam, invigilatorIds };

    this.examDataService.updateExam(updatedExam)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.notificationService.success('Surveillants mis à jour avec succès');
          this.selectedExam = updatedExam;
          this.updateCurrentInvigilators();
          this.loadData();
        },
        error: (err) => {
          console.error('Error updating invigilators:', err);
          this.notificationService.error('Erreur lors de la mise à jour');
        }
      });
  }
}
