import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanLoad, Route, Router, RouterStateSnapshot, UrlSegment, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { UserRole } from '../models';
import { AuthService } from '../services/auth.service';

/**
 * Guard pour protéger les routes d'administration
 * Implémente CanActivate et CanLoad pour sécuriser le lazy loading
 * Vérifie que l'utilisateur a le rôle ADMIN
 */
@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate, CanLoad {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  /**
   * Vérifie si l'utilisateur peut activer la route
   * Redirige vers /home si l'utilisateur n'est pas ADMIN
   */
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    return this.checkAdminAccess();
  }

  /**
   * Vérifie si le module peut être chargé (lazy loading)
   * Empêche le chargement du module si l'utilisateur n'est pas ADMIN
   */
  canLoad(
    route: Route,
    segments: UrlSegment[]
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    return this.checkAdminAccess();
  }

  /**
   * Méthode privée pour vérifier l'accès administrateur
   */
  private checkAdminAccess(): boolean | UrlTree {
    const user = this.authService.getCurrentUser();
    const isAdmin = user?.role === UserRole.ADMIN;
    
    if (!isAdmin) {
      console.warn('🚫 AdminGuard: Access denied - User is not ADMIN');
      console.log('Current user role:', user?.role || 'No user');
      
      // Redirection vers la page d'accueil si pas ADMIN
      return this.router.createUrlTree(['/home']);
    }

    console.log('✅ AdminGuard: Access granted - User is ADMIN');
    return true;
  }
}
