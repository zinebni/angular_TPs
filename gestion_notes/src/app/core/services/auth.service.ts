import { Injectable } from '@angular/core';
import { AuthSession, LoginCredentials, User, UserRole } from '@models/user.model';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

/**
 * Service d'authentification simulé
 * Gère la connexion, déconnexion et la session utilisateur
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'auth_session';
  private readonly TOKEN_EXPIRY_HOURS = 24;

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor() {
    this.loadSessionFromStorage();
  }

  /**
   * Connexion de l'utilisateur
   * Simule une authentification avec vérification des credentials
   */
  login(credentials: LoginCredentials): Observable<User> {
    const user = this.authenticateUser(credentials);

    if (!user) {
      return throwError(() => new Error('Identifiants invalides'));
    }

    return of(user).pipe(
      delay(500), // Simule un délai réseau
      tap(authenticatedUser => {
        this.setSession(authenticatedUser);
      })
    );
  }

  /**
   * Déconnexion de l'utilisateur
   */
  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  /**
   * Récupère l'utilisateur courant
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Vérifie si l'utilisateur est authentifié
   */
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Vérifie si l'utilisateur a un rôle spécifique
   */
  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  /**
   * Vérifie si l'utilisateur a l'un des rôles spécifiés
   */
  hasAnyRole(roles: UserRole[]): boolean {
    const user = this.getCurrentUser();
    return user ? roles.includes(user.role) : false;
  }

  /**
   * Authentifie l'utilisateur avec les credentials fournis
   * Vérifie contre les utilisateurs mockés
   */
  private authenticateUser(credentials: LoginCredentials): User | null {
    const users = this.getMockUsers();
    const user = users.find(
      u => u.username === credentials.username && u.password === credentials.password
    );
    return user || null;
  }

  /**
   * Crée et sauvegarde une session utilisateur
   */
  private setSession(user: User): void {
    const expiresAt = Date.now() + (this.TOKEN_EXPIRY_HOURS * 60 * 60 * 1000);
    const session: AuthSession = {
      user,
      token: this.generateToken(),
      expiresAt
    };

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(session));
    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
  }

  /**
   * Charge la session depuis le localStorage
   */
  private loadSessionFromStorage(): void {
    const sessionData = localStorage.getItem(this.STORAGE_KEY);
    if (sessionData) {
      try {
        const session: AuthSession = JSON.parse(sessionData);
        if (session.expiresAt > Date.now()) {
          this.currentUserSubject.next(session.user);
          this.isAuthenticatedSubject.next(true);
        } else {
          this.logout();
        }
      } catch (error) {
        this.logout();
      }
    }
  }

  /**
   * Génère un token simulé
   */
  private generateToken(): string {
    return 'mock-jwt-token-' + Math.random().toString(36).substring(2);
  }

  /**
   * Retourne les utilisateurs mockés pour la démo
   */
  private getMockUsers(): User[] {
    return [
      {
        id: 'admin-1',
        username: 'admin',
        password: 'admin123',
        role: UserRole.ADMIN
      },
      {
        id: 'student-1',
        username: 'student1',
        password: 'student123',
        role: UserRole.STUDENT,
        studentId: 'std-1'
      },
      {
        id: 'student-2',
        username: 'student2',
        password: 'student123',
        role: UserRole.STUDENT,
        studentId: 'std-2'
      }
    ];
  }
}

