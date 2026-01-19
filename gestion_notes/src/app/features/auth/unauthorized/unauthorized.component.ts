import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '@core/services/auth.service';

/**
 * Composant affiché quand l'utilisateur n'a pas les permissions nécessaires
 */
@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="unauthorized-container">
      <mat-card class="unauthorized-card">
        <mat-card-header>
          <mat-icon class="error-icon">block</mat-icon>
        </mat-card-header>
        <mat-card-content>
          <h1>Accès Refusé</h1>
          <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
          <p class="hint">Veuillez contacter un administrateur si vous pensez qu'il s'agit d'une erreur.</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="goBack()">
            <mat-icon>arrow_back</mat-icon>
            Retour
          </button>
          <button mat-raised-button (click)="logout()">
            <mat-icon>logout</mat-icon>
            Se déconnecter
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .unauthorized-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f5f5f5;
      padding: 20px;
    }

    .unauthorized-card {
      max-width: 500px;
      text-align: center;
      padding: 40px;

      mat-card-header {
        display: flex;
        justify-content: center;
        margin-bottom: 24px;
      }

      .error-icon {
        font-size: 80px;
        width: 80px;
        height: 80px;
        color: #f44336;
      }

      h1 {
        font-size: 32px;
        margin: 16px 0;
        color: #333;
      }

      p {
        color: #666;
        margin: 12px 0;
        font-size: 16px;
      }

      .hint {
        font-size: 14px;
        font-style: italic;
      }

      mat-card-actions {
        display: flex;
        gap: 12px;
        justify-content: center;
        margin-top: 32px;

        button {
          mat-icon {
            margin-right: 8px;
          }
        }
      }
    }
  `]
})
export class UnauthorizedComponent {
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  goBack(): void {
    this.router.navigate(['/']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

