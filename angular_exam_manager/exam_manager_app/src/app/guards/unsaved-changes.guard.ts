import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanDeactivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

/**
 * Interface que doivent implémenter les composants utilisant ce guard
 */
export interface CanComponentDeactivate {
  canDeactivate: () => Observable<boolean> | Promise<boolean> | boolean;
}

/**
 * Guard pour protéger contre la perte de modifications non sauvegardées
 * Utilisé sur ManageExamsComponent
 * Implémente CanDeactivate pour demander confirmation avant de quitter
 */
@Injectable({
  providedIn: 'root'
})
export class UnsavedChangesGuard implements CanDeactivate<CanComponentDeactivate> {
  
  /**
   * Vérifie si l'utilisateur peut quitter le composant
   * Demande confirmation si des modifications sont en cours
   */
  canDeactivate(
    component: CanComponentDeactivate,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    // Appelle la méthode canDeactivate du composant
    const canLeave = component.canDeactivate ? component.canDeactivate() : true;
    
    if (canLeave === false) {
      console.warn('⚠️ UnsavedChangesGuard: User has unsaved changes');
      
      // Demander confirmation à l'utilisateur
      const confirmation = window.confirm(
        'Vous avez des modifications non sauvegardées. Voulez-vous vraiment quitter cette page ?'
      );
      
      if (confirmation) {
        console.log('✅ UnsavedChangesGuard: User confirmed navigation');
        return true;
      } else {
        console.log('🚫 UnsavedChangesGuard: User cancelled navigation');
        return false;
      }
    }
    
    console.log('✅ UnsavedChangesGuard: No unsaved changes, navigation allowed');
    return true;
  }
}
