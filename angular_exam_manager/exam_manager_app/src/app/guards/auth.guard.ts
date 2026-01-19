import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * Guard pour protéger les routes nécessitant une authentification
 * Utilisé pour la zone Teacher
 * Implémente CanActivate pour vérifier avant d'activer une route
 */
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  /**
   * Vérifie si l'utilisateur peut activer la route
   * Redirige vers /home si l'utilisateur n'est pas connecté
   */
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    const isLoggedIn = this.authService.isLoggedIn();
    
    if (!isLoggedIn) {
      console.warn('🚫 AuthGuard: Access denied - User not logged in');
      // Redirection vers la page d'accueil si non connecté
      return this.router.createUrlTree(['/home']);
    }

    console.log('✅ AuthGuard: Access granted');
    return true;
  }
}
