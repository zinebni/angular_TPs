import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Exam, Room } from '../../models';
import { ExamDataService } from '../../services/exam-data.service';
import { NotificationService } from '../../services/notification.service';
import { ExamDatePipe } from '../../shared/pipes/exam-date.pipe';

/**
 * Composant pour assigner des salles aux examens
 * Utilise ngOnInit et ngOnDestroy
 */
@Component({
  selector: 'app-assign-rooms',
  standalone: true,
  imports: [CommonModule, FormsModule, ExamDatePipe],
  template: `
    <div class="assign-rooms">
      <h2>🏫 Attribution des Salles</h2>
      <p class="subtitle">Assignez des salles aux examens planifiés</p>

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
                <p class="room-info">
                  🏫 Salle actuelle: <strong>{{ exam.roomId }}</strong>
                </p>
                <p>👥 {{ exam.studentCount }} étudiants</p>
              </div>
            }
          </div>
        </div>

        <!-- Liste des salles disponibles -->
        <div class="rooms-section">
          <h3>Salles Disponibles</h3>
          
          @if (selectedExam) {
            <div class="selected-info">
              <p><strong>Examen sélectionné:</strong></p>
              <p>{{ selectedExam.module }}</p>
              <p class="capacity-need">
                Capacité requise: {{ selectedExam.studentCount }} places
              </p>
            </div>

            <div class="items-list">
              @for (room of rooms; track room.id) {
                <div 
                  class="room-item"
                  [class.current]="selectedExam.roomId === room.id"
                  [class.insufficient]="room.capacity < selectedExam.studentCount"
                  (click)="assignRoom(room)">
                  <h4>{{ room.name }}</h4>
                  <p>🏢 {{ room.building }} - Étage {{ room.floor }}</p>
                  <p class="capacity" [class.warning]="room.capacity < selectedExam.studentCount">
                    👥 Capacité: {{ room.capacity }} places
                  </p>
                  <p>
                    📽️ Projecteur: {{ room.hasProjector ? 'Oui ✓' : 'Non ✗' }}
                  </p>
                  @if (selectedExam.roomId === room.id) {
                    <span class="badge-current">Salle actuelle</span>
                  }
                  @if (room.capacity < selectedExam.studentCount) {
                    <span class="badge-warning">Capacité insuffisante</span>
                  }
                </div>
              }
            </div>
          } @else {
            <div class="no-selection">
              Sélectionnez un examen pour voir les salles disponibles
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .assign-rooms {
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

    .exams-section, .rooms-section {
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

    .capacity-need {
      font-weight: bold;
      color: #2c3e50;
      margin-top: 10px;
    }

    .items-list {
      max-height: 600px;
      overflow-y: auto;
    }

    .exam-item, .room-item {
      padding: 15px;
      margin-bottom: 15px;
      border: 2px solid #ecf0f1;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .exam-item:hover, .room-item:hover {
      border-color: #3498db;
      box-shadow: 0 2px 4px rgba(52, 152, 219, 0.2);
    }

    .exam-item.selected {
      border-color: #27ae60;
      background: #e8f5e9;
    }

    .room-item.current {
      border-color: #3498db;
      background: #d1ecf1;
    }

    .room-item.insufficient {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .exam-item h4, .room-item h4 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .exam-item p, .room-item p {
      margin: 5px 0;
      color: #34495e;
      font-size: 0.95em;
    }

    .room-info {
      background: #f8f9fa;
      padding: 8px;
      border-radius: 4px;
      margin-top: 10px;
    }

    .capacity.warning {
      color: #e74c3c;
      font-weight: bold;
    }

    .badge-current, .badge-warning {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 0.85em;
      margin-top: 10px;
    }

    .badge-current {
      background: #3498db;
      color: white;
    }

    .badge-warning {
      background: #e74c3c;
      color: white;
    }

    .no-selection {
      text-align: center;
      padding: 60px 20px;
      color: #7f8c8d;
      font-style: italic;
    }
  `]
})
export class AssignRoomsComponent implements OnInit, OnDestroy {
  exams: Exam[] = [];
  rooms: Room[] = [];
  selectedExam: Exam | null = null;
  loading = false;

  private destroy$ = new Subject<void>();

  constructor(
    private examDataService: ExamDataService,
    private notificationService: NotificationService
  ) {}

  /**
   * Lifecycle Hook: ngOnInit
   * Charge les examens et les salles
   */
  ngOnInit(): void {
    console.log('AssignRoomsComponent: ngOnInit called');
    this.loadData();
  }

  /**
   * Lifecycle Hook: ngOnDestroy
   * Nettoie les abonnements
   */
  ngOnDestroy(): void {
    console.log('AssignRoomsComponent: ngOnDestroy called - Cleaning up subscriptions');
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge les données (examens et salles)
   */
  loadData(): void {
    this.loading = true;

    // Charger les examens
    this.examDataService.getExams()
      .pipe(takeUntil(this.destroy$))
      .subscribe(exams => {
        this.exams = exams;
      });

    // Charger les salles
    this.examDataService.getRooms()
      .pipe(takeUntil(this.destroy$))
      .subscribe(rooms => {
        this.rooms = rooms;
        this.loading = false;
      });
  }

  /**
   * Sélectionne un examen
   */
  selectExam(exam: Exam): void {
    this.selectedExam = exam;
    console.log('Selected exam:', exam.module);
  }

  /**
   * Assigne une salle à l'examen sélectionné
   */
  assignRoom(room: Room): void {
    if (!this.selectedExam) return;

    // Vérifier la capacité
    if (room.capacity < this.selectedExam.studentCount) {
      const confirm = window.confirm(
        `⚠️ La capacité de cette salle (${room.capacity}) est insuffisante pour cet examen (${this.selectedExam.studentCount} étudiants).\n\nVoulez-vous quand même l'assigner ?`
      );
      if (!confirm) return;
    }

    // Mettre à jour l'examen
    const updatedExam = { ...this.selectedExam, roomId: room.id };
    
    this.examDataService.updateExam(updatedExam)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.notificationService.success(
            `Salle ${room.name} assignée à l'examen ${this.selectedExam!.module}`
          );
          this.loadData();
          this.selectedExam = updatedExam;
        },
        error: (err) => {
          console.error('Error assigning room:', err);
          this.notificationService.error('Erreur lors de l\'assignation de la salle');
        }
      });
  }
}
