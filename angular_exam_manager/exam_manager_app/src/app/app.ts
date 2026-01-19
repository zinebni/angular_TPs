import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { NotificationComponent } from './shared/components/notification.component';

/**
 * Composant racine de l'application
 * Contient la navigation principale et le router-outlet
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, NotificationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'ExamManager';

  constructor(public authService: AuthService) {}
}
