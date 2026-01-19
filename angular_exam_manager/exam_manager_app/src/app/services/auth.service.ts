import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User, UserRole } from '../models';

/**
 * Service d'authentification
 * Gère l'état de l'utilisateur connecté avec BehaviorSubject
 * Fournit des observables pour surveiller l'état de connexion et le rôle
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // BehaviorSubject pour stocker l'utilisateur courant (null si déconnecté)
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  
  // Observable public de l'utilisateur courant
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  // Observable dérivé pour savoir si l'utilisateur est connecté
  public isLoggedIn$: Observable<boolean> = this.currentUser$.pipe(
    map(user => user !== null)
  );

  // Observable dérivé pour obtenir le rôle de l'utilisateur
  public userRole$: Observable<UserRole | null> = this.currentUser$.pipe(
    map(user => user?.role || null)
  );

  constructor() {
    console.log('AuthService initialized');
    // Vérifier s'il y a un utilisateur sauvegardé dans le localStorage (persistance simple)
    this.loadUserFromStorage();
  }

  /**
   * Connecte un utilisateur avec un rôle spécifique
   * Crée un utilisateur fictif et émet sa valeur via le BehaviorSubject
   */
  login(role: UserRole, username?: string): void {
    const user: User = {
      id: this.generateUserId(),
      username: username || (role === UserRole.ADMIN ? 'admin' : 'teacher'),
      role: role,
      email: `${username || role.toLowerCase()}@univ.fr`
    };

    console.log('✅ User logged in:', user);
    this.currentUserSubject.next(user);
    
    // Sauvegarder dans localStorage pour persistance
    this.saveUserToStorage(user);
  }

  /**
   * Déconnecte l'utilisateur courant
   * Émet null via le BehaviorSubject
   */
  logout(): void {
    console.log('👋 User logged out');
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }

  /**
   * Retourne l'utilisateur courant (valeur synchrone)
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Vérifie si l'utilisateur est connecté (valeur synchrone)
   */
  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  /**
   * Récupère le rôle de l'utilisateur courant (valeur synchrone)
   */
  getUserRole(): UserRole | null {
    return this.currentUserSubject.value?.role || null;
  }

  /**
   * Vérifie si l'utilisateur a le rôle ADMIN
   */
  isAdmin(): boolean {
    return this.getUserRole() === UserRole.ADMIN;
  }

  /**
   * Vérifie si l'utilisateur a le rôle TEACHER
   */
  isTeacher(): boolean {
    return this.getUserRole() === UserRole.TEACHER;
  }

  /**
   * Sauvegarde l'utilisateur dans localStorage
   */
  private saveUserToStorage(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  /**
   * Charge l'utilisateur depuis localStorage
   */
  private loadUserFromStorage(): void {
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
      try {
        const user: User = JSON.parse(userJson);
        this.currentUserSubject.next(user);
        console.log('User loaded from storage:', user);
      } catch (error) {
        console.error('Error loading user from storage:', error);
        localStorage.removeItem('currentUser');
      }
    }
  }

  /**
   * Génère un ID utilisateur unique
   */
  private generateUserId(): string {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}
