import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Composant 404 - Page non trouvée
 */
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="not-found-container">
      <div class="error-code">404</div>
      <h1>Page Non Trouvée</h1>
      <p>Désolé, la page que vous recherchez n'existe pas.</p>
      <a routerLink="/home" class="btn-home">← Retour à l'accueil</a>
    </div>
  `,
  styles: [`
    .not-found-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 80vh;
      text-align: center;
      padding: 20px;
    }

    .error-code {
      font-size: 120px;
      font-weight: bold;
      color: #e74c3c;
      margin-bottom: 20px;
    }

    h1 {
      color: #2c3e50;
      font-size: 2.5em;
      margin-bottom: 15px;
    }

    p {
      color: #7f8c8d;
      font-size: 1.2em;
      margin-bottom: 30px;
    }

    .btn-home {
      display: inline-block;
      padding: 12px 24px;
      background: #3498db;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      font-size: 1.1em;
      transition: background 0.3s;
    }

    .btn-home:hover {
      background: #2980b9;
    }
  `]
})
export class NotFoundComponent { }
