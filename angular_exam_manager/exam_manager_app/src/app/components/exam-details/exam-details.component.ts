import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { switchMap, takeUntil } from 'rxjs/operators';
import { Exam, Invigilator, Room } from '../../models';
import { ExamDataService } from '../../services/exam-data.service';
import { ExamDatePipe } from '../../shared/pipes/exam-date.pipe';

/**
 * Composant de détails d'un examen
 * Utilise:
 * - ngOnInit pour charger les données via les paramètres de route
 * - switchMap pour chainer les requêtes
 * - ngOnDestroy avec takeUntil pour nettoyer
 */
@Component({
  selector: 'app-exam-details',
  standalone: true,
  imports: [CommonModule, RouterLink, ExamDatePipe],
  template: `
    <div class="exam-details-container">
      <div class="header">
        <a routerLink="/exams" class="back-link">← Retour à la liste</a>
      </div>

      @if (loading) {
        <div class="loading">Chargement des détails...</div>
      }

      @if (error) {
        <div class="error">
          ⚠️ {{ error }}
        </div>
      }

      @if (exam) {
        <div class="exam-details">
          <h1>{{ exam.module }}</h1>

          <div class="info-section">
            <h2>📅 Informations Générales</h2>
            <div class="info-grid">
              <div class="info-item">
                <strong>Date:</strong>
                <span>{{ exam.date | examDate }}</span>
              </div>
              <div class="info-item">
                <strong>Horaire:</strong>
                <span>{{ exam.startTime }} - {{ exam.endTime }}</span>
              </div>
              <div class="info-item">
                <strong>Nombre d'étudiants:</strong>
                <span>{{ exam.studentCount }}</span>
              </div>
              @if (exam.description) {
                <div class="info-item full-width">
                  <strong>Description:</strong>
                  <span>{{ exam.description }}</span>
                </div>
              }
            </div>
          </div>

          <div class="info-section">
            <h2>🏫 Salle</h2>
            @if (room) {
              <div class="room-card">
                <h3>{{ room.name }}</h3>
                <div class="room-details">
                  <p><strong>Bâtiment:</strong> {{ room.building }}</p>
                  <p><strong>Étage:</strong> {{ room.floor }}</p>
                  <p><strong>Capacité:</strong> {{ room.capacity }} places</p>
                  <p><strong>Projecteur:</strong> {{ room.hasProjector ? 'Oui ✓' : 'Non ✗' }}</p>
                </div>
              </div>
            } @else {
              <p>Salle non trouvée</p>
            }
          </div>

          <div class="info-section">
            <h2>👥 Surveillants ({{ invigilators.length }})</h2>
            @if (invigilators.length > 0) {
              <div class="invigilators-grid">
                @for (invigilator of invigilators; track invigilator.id) {
                  <div class="invigilator-card">
                    <h4>{{ invigilator.firstName }} {{ invigilator.lastName }}</h4>
                    <p>📧 {{ invigilator.email }}</p>
                    <p>🏢 {{ invigilator.department }}</p>
                    <p class="status" [class.available]="invigilator.available">
                      {{ invigilator.available ? 'Disponible ✓' : 'Non disponible ✗' }}
                    </p>
                  </div>
                }
              </div>
            } @else {
              <p>Aucun surveillant assigné</p>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .exam-details-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 20px;
    }

    .header {
      margin-bottom: 20px;
    }

    .back-link {
      color: #3498db;
      text-decoration: none;
      font-size: 1.1em;
      transition: color 0.3s;
    }

    .back-link:hover {
      color: #2980b9;
    }

    .loading, .error {
      text-align: center;
      padding: 40px;
      font-size: 1.2em;
    }

    .error {
      background: #f8d7da;
      color: #721c24;
      border-radius: 4px;
    }

    .exam-details h1 {
      color: #2c3e50;
      font-size: 2.5em;
      margin-bottom: 30px;
      border-bottom: 3px solid #3498db;
      padding-bottom: 10px;
    }

    .info-section {
      background: white;
      padding: 25px;
      margin-bottom: 25px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .info-section h2 {
      color: #34495e;
      margin-bottom: 20px;
      font-size: 1.5em;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 15px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .info-item.full-width {
      grid-column: 1 / -1;
    }

    .info-item strong {
      color: #7f8c8d;
      font-size: 0.9em;
    }

    .info-item span {
      color: #2c3e50;
      font-size: 1.1em;
    }

    .room-card {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #3498db;
    }

    .room-card h3 {
      color: #2c3e50;
      margin-bottom: 15px;
    }

    .room-details p {
      margin: 8px 0;
      color: #34495e;
    }

    .invigilators-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 15px;
    }

    .invigilator-card {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
      border-left: 4px solid #27ae60;
    }

    .invigilator-card h4 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .invigilator-card p {
      margin: 5px 0;
      color: #34495e;
      font-size: 0.95em;
    }

    .status {
      font-weight: bold;
      margin-top: 10px;
    }

    .status.available {
      color: #27ae60;
    }

    .status:not(.available) {
      color: #e74c3c;
    }
  `]
})
export class ExamDetailsComponent implements OnInit, OnDestroy {
  exam: Exam | null = null;
  room: Room | null = null;
  invigilators: Invigilator[] = [];
  loading = false;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private examDataService: ExamDataService
  ) {}

  /**
   * Lifecycle Hook: ngOnInit
   * Récupère l'ID de l'examen depuis les paramètres de route
   * Utilise switchMap pour enchainer les requêtes
   */
  ngOnInit(): void {
    console.log('ExamDetailsComponent: ngOnInit called');
    this.loading = true;

    // Récupération de l'ID depuis les paramètres de route avec switchMap
    this.route.paramMap
      .pipe(
        takeUntil(this.destroy$),
        switchMap(params => {
          const id = params.get('id');
          if (!id) {
            this.error = 'ID d\'examen manquant';
            this.loading = false;
            throw new Error('No exam ID provided');
          }
          console.log('Loading exam with ID:', id);
          return this.examDataService.getExamById(id);
        })
      )
      .subscribe({
        next: (exam) => {
          if (exam) {
            this.exam = exam;
            this.loadRelatedData(exam);
          } else {
            this.error = 'Examen non trouvé';
            this.loading = false;
          }
        },
        error: (err) => {
          console.error('Error loading exam:', err);
          this.error = 'Erreur lors du chargement de l\'examen';
          this.loading = false;
        }
      });
  }

  /**
   * Lifecycle Hook: ngOnDestroy
   * Nettoie les abonnements
   */
  ngOnDestroy(): void {
    console.log('ExamDetailsComponent: ngOnDestroy called - Cleaning up subscriptions');
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge les données liées (salle et surveillants)
   */
  private loadRelatedData(exam: Exam): void {
    // Charger la salle
    this.examDataService.getRoomById(exam.roomId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(room => {
        this.room = room || null;
      });

    // Charger les surveillants
    this.examDataService.getInvigilators()
      .pipe(takeUntil(this.destroy$))
      .subscribe(allInvigilators => {
        this.invigilators = allInvigilators.filter(inv =>
          exam.invigilatorIds.includes(inv.id)
        );
        this.loading = false;
      });
  }
}
