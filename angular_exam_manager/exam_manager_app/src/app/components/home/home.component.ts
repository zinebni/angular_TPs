import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserRole } from '../../models';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

/**
 * Composant Home - Page d'accueil avec authentification
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home-container">
      <h1>🎓 ExamManager</h1>
      <p class="subtitle">Système de gestion des examens universitaires</p>

      @if (authService.currentUser$ | async; as user) {
        <div class="welcome-section">
          <h2>Bienvenue, {{ user.username }} !</h2>
          <p>Rôle: <strong>{{ user.role }}</strong></p>
          
          <div class="action-buttons">
            <a routerLink="/exams" class="btn btn-primary">Voir les examens</a>
            
            @if (user.role === 'TEACHER') {
              <a routerLink="/teacher" class="btn btn-secondary">Tableau de bord Enseignant</a>
            }
            
            @if (user.role === 'ADMIN') {
              <a routerLink="/admin" class="btn btn-admin">Administration</a>
            }
            
            <button (click)="logout()" class="btn btn-outline">Déconnexion</button>
          </div>
        </div>
      } @else {
        <div class="login-section">
          <h2>Connexion</h2>
          <p>Choisissez votre rôle pour accéder à l'application</p>
          
          <div class="login-buttons">
            <button (click)="loginAsTeacher()" class="btn btn-primary">
              👨‍🏫 Connexion Enseignant
            </button>
            <button (click)="loginAsAdmin()" class="btn btn-admin">
              🔧 Connexion Administrateur
            </button>
          </div>
        </div>
      }

      <div class="features">
        <h3>Fonctionnalités</h3>
        <ul>
          <li>📋 Consultation des examens planifiés</li>
          <li>🏫 Gestion des salles d'examen</li>
          <li>👥 Attribution des surveillants</li>
          <li>🔐 Accès sécurisé par rôle</li>
          <li>⚡ Application 100% Frontend avec RxJS</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
      text-align: center;
    }

    h1 {
      font-size: 3em;
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .subtitle {
      font-size: 1.2em;
      color: #7f8c8d;
      margin-bottom: 40px;
    }

    .welcome-section, .login-section {
      background: #f8f9fa;
      padding: 30px;
      border-radius: 8px;
      margin-bottom: 40px;
    }

    h2 {
      color: #34495e;
      margin-bottom: 20px;
    }

    .action-buttons, .login-buttons {
      display: flex;
      gap: 15px;
      justify-content: center;
      flex-wrap: wrap;
      margin-top: 20px;
    }

    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s;
    }

    .btn-primary {
      background: #3498db;
      color: white;
    }

    .btn-primary:hover {
      background: #2980b9;
    }

    .btn-secondary {
      background: #27ae60;
      color: white;
    }

    .btn-secondary:hover {
      background: #229954;
    }

    .btn-admin {
      background: #e74c3c;
      color: white;
    }

    .btn-admin:hover {
      background: #c0392b;
    }

    .btn-outline {
      background: white;
      color: #7f8c8d;
      border: 2px solid #bdc3c7;
    }

    .btn-outline:hover {
      background: #ecf0f1;
    }

    .features {
      text-align: left;
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .features h3 {
      color: #2c3e50;
      margin-bottom: 20px;
    }

    .features ul {
      list-style: none;
      padding: 0;
    }

    .features li {
      padding: 10px 0;
      font-size: 1.1em;
      color: #34495e;
    }
  `]
})
export class HomeComponent {
  
  constructor(
    public authService: AuthService,
    private notificationService: NotificationService
  ) {}

  loginAsTeacher(): void {
    this.authService.login(UserRole.TEACHER);
    this.notificationService.success('Connecté en tant qu\'Enseignant');
  }

  loginAsAdmin(): void {
    this.authService.login(UserRole.ADMIN);
    this.notificationService.success('Connecté en tant qu\'Administrateur');
  }

  logout(): void {
    this.authService.logout();
    this.notificationService.info('Déconnecté avec succès');
  }
}
