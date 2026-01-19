import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * Composant du tableau de bord administrateur
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="admin-dashboard">
      <div class="header">
        <h1>🔧 Administration - ExamManager</h1>
        @if (authService.currentUser$ | async; as user) {
          <p class="welcome">Connecté en tant qu'<strong>{{ user.username }}</strong></p>
        }
      </div>

      <nav class="admin-nav">
        <a routerLink="/admin" [routerLinkActive]="'active'" [routerLinkActiveOptions]="{exact: true}" class="nav-link">
          📊 Vue d'ensemble
        </a>
        <a routerLink="/admin/manage-exams" [routerLinkActive]="'active'" class="nav-link">
          📋 Gérer les examens
        </a>
        <a routerLink="/admin/assign-rooms" [routerLinkActive]="'active'" class="nav-link">
          🏫 Assigner les salles
        </a>
        <a routerLink="/admin/assign-invigilators" [routerLinkActive]="'active'" class="nav-link">
          👥 Assigner les surveillants
        </a>
      </nav>

      <div class="admin-content">
        <router-outlet></router-outlet>
      </div>

      <!-- Vue d'ensemble par défaut -->
      <div class="default-view">
        <div class="welcome-card">
          <h2>Bienvenue dans l'administration</h2>
          <p>Utilisez le menu ci-dessus pour accéder aux différentes fonctionnalités:</p>
          
          <ul class="features-list">
            <li>
              <strong>📋 Gérer les examens:</strong> Créer, modifier et supprimer des examens
            </li>
            <li>
              <strong>🏫 Assigner les salles:</strong> Attribuer des salles aux examens
            </li>
            <li>
              <strong>👥 Assigner les surveillants:</strong> Gérer l'affectation des surveillants
            </li>
          </ul>

          <div class="quick-stats">
            <div class="stat">
              <span class="stat-icon">📚</span>
              <span class="stat-text">Gestion complète des examens</span>
            </div>
            <div class="stat">
              <span class="stat-icon">🔐</span>
              <span class="stat-text">Accès sécurisé administrateur</span>
            </div>
            <div class="stat">
              <span class="stat-icon">⚡</span>
              <span class="stat-text">Interface réactive avec RxJS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      max-width: 1400px;
      margin: 0 auto;
      padding: 20px;
    }

    .header {
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 3px solid #e74c3c;
    }

    .header h1 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .welcome {
      color: #7f8c8d;
      font-size: 1.1em;
    }

    .admin-nav {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      background: #34495e;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 30px;
    }

    .nav-link {
      padding: 12px 20px;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      transition: all 0.3s;
    }

    .nav-link:hover {
      background: #2c3e50;
    }

    .nav-link.active {
      background: #e74c3c;
    }

    .admin-content {
      min-height: 400px;
    }

    .welcome-card {
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .welcome-card h2 {
      color: #2c3e50;
      margin-bottom: 20px;
    }

    .welcome-card > p {
      color: #7f8c8d;
      margin-bottom: 30px;
      font-size: 1.1em;
    }

    .features-list {
      list-style: none;
      padding: 0;
      margin-bottom: 40px;
    }

    .features-list li {
      padding: 15px;
      margin-bottom: 10px;
      background: #f8f9fa;
      border-left: 4px solid #e74c3c;
      border-radius: 4px;
    }

    .features-list strong {
      color: #2c3e50;
    }

    .quick-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }

    .stat {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 20px;
      background: #ecf0f1;
      border-radius: 8px;
    }

    .stat-icon {
      font-size: 2.5em;
    }

    .stat-text {
      color: #34495e;
      font-weight: 500;
    }
  `]
})
export class AdminDashboardComponent {
  constructor(public authService: AuthService) {}
}
