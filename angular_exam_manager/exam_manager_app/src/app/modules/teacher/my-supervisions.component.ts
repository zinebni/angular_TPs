import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Exam, Invigilator } from '../../models';
import { ExamDataService } from '../../services/exam-data.service';
import { ExamDatePipe } from '../../shared/pipes/exam-date.pipe';

/**
 * Composant des surveillances de l'enseignant
 * Route enfant de TeacherDashboard
 * Utilise ngOnInit et ngOnDestroy
 */
@Component({
  selector: 'app-my-supervisions',
  standalone: true,
  imports: [CommonModule, RouterLink, ExamDatePipe],
  template: `
    <div class="supervisions-container">
      <h2>👁️ Mes Surveillances</h2>
      <p class="subtitle">Examens où je suis assigné comme surveillant</p>

      @if (loading) {
        <div class="loading">Chargement des surveillances...</div>
      }

      @if (mySupervisions.length === 0 && !loading) {
        <div class="no-supervisions">
          <p>Vous n'êtes assigné à aucune surveillance pour le moment.</p>
          <a routerLink="/exams" class="btn-view-exams">Voir tous les examens</a>
        </div>
      }

      @if (mySupervisions.length > 0) {
        <div class="supervisions-list">
          @for (supervision of mySupervisions; track supervision.exam.id) {
            <div class="supervision-card">
              <div class="exam-header">
                <h3>{{ supervision.exam.module }}</h3>
                <span class="badge">{{ supervision.exam.date | examDate }}</span>
              </div>

              <div class="exam-details">
                <div class="detail-row">
                  <span class="label">🕐 Horaire:</span>
                  <span>{{ supervision.exam.startTime }} - {{ supervision.exam.endTime }}</span>
                </div>
                <div class="detail-row">
                  <span class="label">🏫 Salle:</span>
                  <span>{{ supervision.exam.roomId }}</span>
                </div>
                <div class="detail-row">
                  <span class="label">👥 Étudiants:</span>
                  <span>{{ supervision.exam.studentCount }}</span>
                </div>
                <div class="detail-row">
                  <span class="label">👁️ Co-surveillants:</span>
                  <span>{{ supervision.coInvigilators.length }}</span>
                </div>
              </div>

              @if (supervision.coInvigilators.length > 0) {
                <div class="co-invigilators">
                  <p class="section-title">Autres surveillants:</p>
                  <div class="invigilator-list">
                    @for (inv of supervision.coInvigilators; track inv.id) {
                      <span class="invigilator-badge">
                        {{ inv.firstName }} {{ inv.lastName }}
                      </span>
                    }
                  </div>
                </div>
              }

              <div class="card-actions">
                <a [routerLink]="['/exams', supervision.exam.id]" class="btn-details">
                  Voir les détails →
                </a>
              </div>
            </div>
          }
        </div>

        <div class="summary">
          <p><strong>Total:</strong> {{ mySupervisions.length }} surveillance(s)</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .supervisions-container {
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
      font-size: 1.2em;
      color: #7f8c8d;
    }

    .no-supervisions {
      text-align: center;
      padding: 60px 20px;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .no-supervisions p {
      color: #7f8c8d;
      margin-bottom: 20px;
      font-size: 1.1em;
    }

    .btn-view-exams {
      display: inline-block;
      padding: 12px 24px;
      background: #3498db;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      transition: background 0.3s;
    }

    .btn-view-exams:hover {
      background: #2980b9;
    }

    .supervisions-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 30px;
    }

    .supervision-card {
      background: white;
      border-radius: 8px;
      padding: 25px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      border-left: 4px solid #27ae60;
    }

    .exam-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 2px solid #ecf0f1;
    }

    .exam-header h3 {
      color: #2c3e50;
      margin: 0;
    }

    .badge {
      background: #3498db;
      color: white;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.9em;
    }

    .exam-details {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 20px;
    }

    .detail-row {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .label {
      color: #7f8c8d;
      font-size: 0.9em;
    }

    .detail-row > span:last-child {
      color: #2c3e50;
      font-weight: 500;
    }

    .co-invigilators {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 4px;
      margin-bottom: 15px;
    }

    .section-title {
      color: #34495e;
      font-weight: 500;
      margin-bottom: 10px;
    }

    .invigilator-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .invigilator-badge {
      background: white;
      color: #34495e;
      padding: 5px 12px;
      border-radius: 15px;
      font-size: 0.9em;
      border: 1px solid #ddd;
    }

    .card-actions {
      display: flex;
      justify-content: flex-end;
    }

    .btn-details {
      padding: 8px 16px;
      background: #27ae60;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      transition: background 0.3s;
    }

    .btn-details:hover {
      background: #229954;
    }

    .summary {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 4px;
      text-align: center;
    }

    .summary strong {
      color: #2c3e50;
    }
  `]
})
export class MySupervisionsComponent implements OnInit, OnDestroy {
  mySupervisions: Array<{ exam: Exam; coInvigilators: Invigilator[] }> = [];
  loading = false;

  private destroy$ = new Subject<void>();
  // ID de l'enseignant simulé (dans un vrai système, viendrait de l'utilisateur connecté)
  private readonly myInvigilatorId = 'I1';

  constructor(private examDataService: ExamDataService) {}

  /**
   * Lifecycle Hook: ngOnInit
   * Charge les surveillances de l'enseignant
   */
  ngOnInit(): void {
    console.log('MySupervisionsComponent: ngOnInit called');
    this.loadMySupervisions();
  }

  /**
   * Lifecycle Hook: ngOnDestroy
   * Nettoie les abonnements
   */
  ngOnDestroy(): void {
    console.log('MySupervisionsComponent: ngOnDestroy called - Cleaning up subscriptions');
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge les surveillances de l'enseignant
   */
  private loadMySupervisions(): void {
    this.loading = true;

    // Charger les examens où je suis surveillant
    this.examDataService.getExams()
      .pipe(takeUntil(this.destroy$))
      .subscribe(exams => {
        // Filtrer les examens où je suis assigné
        const myExams = exams.filter(exam =>
          exam.invigilatorIds.includes(this.myInvigilatorId)
        );

        // Charger les informations des co-surveillants
        this.examDataService.getInvigilators()
          .pipe(takeUntil(this.destroy$))
          .subscribe(invigilators => {
            this.mySupervisions = myExams.map(exam => ({
              exam,
              coInvigilators: invigilators.filter(inv =>
                exam.invigilatorIds.includes(inv.id) && inv.id !== this.myInvigilatorId
              )
            }));
            this.loading = false;
          });
      });
  }
}
