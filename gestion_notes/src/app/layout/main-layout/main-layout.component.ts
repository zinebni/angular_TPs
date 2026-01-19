import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { SharedModule } from '@shared/shared.module';
import { AuthService } from '@core/services/auth.service';
import { User, UserRole } from '@models/user.model';

/**
 * Composant de layout principal avec sidebar et navbar
 * Gère la navigation et l'affichage selon le rôle de l'utilisateur
 */
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SharedModule],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent implements OnInit {
  currentUser$!: Observable<User | null>;
  isAuthenticated$!: Observable<boolean>;
  sidenavOpened = true;
  UserRole = UserRole;

  adminMenuItems = [
    { icon: 'dashboard', label: 'Tableau de bord', route: '/dashboard' },
    { icon: 'school', label: 'Étudiants', route: '/students' },
    { icon: 'book', label: 'Modules', route: '/modules' },
    { icon: 'assignment', label: 'Contrôles', route: '/controls' }
  ];

  studentMenuItems = [
    { icon: 'dashboard', label: 'Tableau de bord', route: '/dashboard' },
    { icon: 'grade', label: 'Mes Notes', route: '/my-grades' }
  ];

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser$ = this.authService.currentUser$;
    this.isAuthenticated$ = this.authService.isAuthenticated$;
  }

  /**
   * Récupère les éléments de menu selon le rôle
   */
  getMenuItems(user: User | null): any[] {
    if (!user) return [];
    return user.role === UserRole.ADMIN ? this.adminMenuItems : this.studentMenuItems;
  }

  /**
   * Déconnexion de l'utilisateur
   */
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  /**
   * Toggle du sidenav
   */
  toggleSidenav(): void {
    this.sidenavOpened = !this.sidenavOpened;
  }
}

