import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { User } from '../../models';
import { AuthService } from '../../services/auth.service';
import { ExamDataService } from '../../services/exam-data.service';

/**
 * Composant du tableau de bord enseignant
 * Utilise ngOnInit pour charger les données de l'enseignant
 * Utilise ngOnDestroy pour nettoyer les abonnements
 */
@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="teacher-dashboard">
      <div class="header">
        <h1>👨‍🏫 Tableau de Bord Enseignant</h1>
        @if (currentUser) {
          <p class="welcome">Bienvenue, {{ currentUser.username }}</p>
        }
      </div>

      <div class="dashboard-content">
        <!-- Navigation secondaire -->
        <nav class="sub-nav">
          <a routerLink="/teacher" [routerLinkActive]="'active'" [routerLinkActiveOptions]="{exact: true}" class="nav-link">
            📊 Vue d'ensemble
          </a>
          <a routerLink="/teacher/my-supervisions" [routerLinkActive]="'active'" class="nav-link">
            👁️ Mes surveillances
          </a>
        </nav>

        <!-- Outlet pour les routes enfants -->
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>

        <!-- Vue d'ensemble par défaut -->
        @if (showOverview) {
          <div class="overview">
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-icon">📋</div>
                <div class="stat-info">
                  <h3>{{ totalExams }}</h3>
                  <p>Examens planifiés</p>
                </div>
              </div>

              <div class="stat-card">
                <div class="stat-icon">👁️</div>
                <div class="stat-info">
                  <h3>{{ mySupervisions }}</h3>
                  <p>Mes surveillances</p>
                </div>
              </div>

              <div class="stat-card">
                <div class="stat-icon">👥</div>
                <div class="stat-info">
                  <h3>{{ totalStudents }}</h3>
                  <p>Étudiants total</p>
                </div>
              </div>

              <div class="stat-card">
                <div class="stat-icon">🏫</div>
                <div class="stat-info">
                  <h3>{{ uniqueRooms }}</h3>
                  <p>Salles utilisées</p>
                </div>
              </div>
            </div>

            <div class="quick-actions">
              <h2>Actions Rapides</h2>
              <div class="actions-grid">
                <a routerLink="/exams" class="action-card">
                  <span class="action-icon">📋</span>
                  <span>Consulter les examens</span>
                </a>
                <a routerLink="/teacher/my-supervisions" class="action-card">
                  <span class="action-icon">👁️</span>
                  <span>Voir mes surveillances</span>
                </a>
                <a routerLink="/home" class="action-card">
                  <span class="action-icon">🏠</span>
                  <span>Retour à l'accueil</span>
                </a>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .teacher-dashboard {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .header {
      margin-bottom: 30px;
    }

    .header h1 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .welcome {
      color: #7f8c8d;
      font-size: 1.1em;
    }

    .sub-nav {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
      background: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
    }

    .nav-link {
      padding: 10px 20px;
      text-decoration: none;
      color: #34495e;
      border-radius: 4px;
      transition: all 0.3s;
    }

    .nav-link:hover {
      background: #e9ecef;
    }

    .nav-link.active {
      background: #27ae60;
      color: white;
    }

    .content-area {
      min-height: 200px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .stat-icon {
      font-size: 3em;
    }

    .stat-info h3 {
      font-size: 2em;
      color: #2c3e50;
      margin: 0;
    }

    .stat-info p {
      color: #7f8c8d;
      margin: 5px 0 0 0;
    }

    .quick-actions h2 {
      color: #2c3e50;
      margin-bottom: 20px;
    }

    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 15px;
    }

    .action-card {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 20px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      text-decoration: none;
      color: #2c3e50;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .action-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .action-icon {
      font-size: 2em;
    }
  `]
})
export class TeacherDashboardComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  totalExams = 0;
  mySupervisions = 0;
  totalStudents = 0;
  uniqueRooms = 0;
  showOverview = true;

  private destroy$ = new Subject<void>();

  constructor(
    private authService: AuthService,
    private examDataService: ExamDataService
  ) {}

  /**
   * Lifecycle Hook: ngOnInit
   * Charge les données du tableau de bord
   */
  ngOnInit(): void {
    console.log('TeacherDashboardComponent: ngOnInit called');

    // Récupérer l'utilisateur courant
    this.authService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        this.currentUser = user;
      });

    // Charger les statistiques
    this.loadStatistics();
  }

  /**
   * Lifecycle Hook: ngOnDestroy
   * Nettoie les abonnements
   */
  ngOnDestroy(): void {
    console.log('TeacherDashboardComponent: ngOnDestroy called - Cleaning up subscriptions');
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge les statistiques du tableau de bord
   */
  private loadStatistics(): void {
    this.examDataService.getExams()
      .pipe(takeUntil(this.destroy$))
      .subscribe(exams => {
        this.totalExams = exams.length;
        this.totalStudents = exams.reduce((sum, exam) => sum + exam.studentCount, 0);
        
        // Simuler le nombre de surveillances de l'enseignant
        this.mySupervisions = Math.floor(exams.length * 0.3);
        
        // Compter les salles uniques
        const roomIds = new Set(exams.map(e => e.roomId));
        this.uniqueRooms = roomIds.size;
      });
  }
}
