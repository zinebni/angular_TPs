import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '@models/user.model';

/**
 * Guard basé sur les rôles
 * Vérifie si l'utilisateur a le rôle requis pour accéder à une route
 * Utilisation : canActivate: [roleGuard], data: { roles: [UserRole.ADMIN] }
 */
export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Vérifie d'abord si l'utilisateur est authentifié
  if (!authService.isAuthenticated()) {
    router.navigate(['/login'], { 
      queryParams: { returnUrl: state.url } 
    });
    return false;
  }

  // Récupère les rôles autorisés depuis les données de la route
  const allowedRoles = route.data['roles'] as UserRole[];
  
  if (!allowedRoles || allowedRoles.length === 0) {
    // Si aucun rôle n'est spécifié, on autorise l'accès
    return true;
  }

  // Vérifie si l'utilisateur a l'un des rôles autorisés
  if (authService.hasAnyRole(allowedRoles)) {
    return true;
  }

  // Redirige vers une page d'accès refusé ou la page d'accueil
  router.navigate(['/unauthorized']);
  return false;
};

/**
 * Guard spécifique pour les administrateurs
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  if (authService.hasRole(UserRole.ADMIN)) {
    return true;
  }

  router.navigate(['/unauthorized']);
  return false;
};

/**
 * Guard spécifique pour les étudiants
 */
export const studentGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  if (authService.hasRole(UserRole.STUDENT)) {
    return true;
  }

  router.navigate(['/unauthorized']);
  return false;
};

