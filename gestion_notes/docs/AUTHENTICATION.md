# 🔐 Guide de l'Authentification Frontend Simulée

## Introduction

Ce guide explique en détail le système d'authentification frontend simulé implémenté dans l'application. Bien qu'il n'y ait pas de backend réel, le système simule un comportement d'authentification complet avec gestion des rôles.

## Architecture de l'Authentification

### 1. AuthService

Le **AuthService** est le cœur du système d'authentification. Il gère :
- La connexion des utilisateurs
- La déconnexion
- La session utilisateur
- La vérification des rôles

#### Code Principal

```typescript
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
}
```

#### Pourquoi BehaviorSubject ?

Un **BehaviorSubject** est utilisé car :
- Il garde toujours la dernière valeur émise
- Les nouveaux abonnés reçoivent immédiatement la valeur courante
- Parfait pour gérer l'état de l'authentification

### 2. Processus de Connexion

#### Étape 1 : Soumission du Formulaire

```typescript
onSubmit(): void {
  const credentials = this.loginForm.value;
  this.authService.login(credentials).subscribe({
    next: (user) => {
      if (user) {
        // Connexion réussie
        this.router.navigate(['/dashboard']);
      }
    }
  });
}
```

#### Étape 2 : Vérification des Credentials

```typescript
login(credentials: LoginCredentials): Observable<User> {
  return of(this.authenticateUser(credentials)).pipe(
    delay(500), // Simule un délai réseau
    tap(user => {
      if (user) {
        this.setSession(user);
      }
    })
  );
}
```

#### Étape 3 : Création de la Session

```typescript
private setSession(user: User): void {
  const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // 24h
  const session: AuthSession = {
    user,
    token: this.generateToken(),
    expiresAt
  };

  localStorage.setItem('auth_session', JSON.stringify(session));
  this.currentUserSubject.next(user);
  this.isAuthenticatedSubject.next(true);
}
```

### 3. Stockage de la Session

La session est stockée dans le **LocalStorage** avec :
- **user** : Informations de l'utilisateur
- **token** : Token simulé (JWT-like)
- **expiresAt** : Timestamp d'expiration

#### Avantages du LocalStorage

✅ Persistance entre les rechargements de page
✅ Facile à implémenter
✅ Pas besoin de backend

#### Inconvénients

❌ Vulnérable aux attaques XSS (dans un vrai projet, utiliser httpOnly cookies)
❌ Limité à 5-10 MB
❌ Synchrone (peut bloquer le thread principal)

### 4. Vérification de la Session

Au démarrage de l'application, le service vérifie si une session existe :

```typescript
private loadSessionFromStorage(): void {
  const sessionData = localStorage.getItem('auth_session');
  if (sessionData) {
    const session: AuthSession = JSON.parse(sessionData);
    if (session.expiresAt > Date.now()) {
      // Session valide
      this.currentUserSubject.next(session.user);
      this.isAuthenticatedSubject.next(true);
    } else {
      // Session expirée
      this.logout();
    }
  }
}
```

## Gestion des Rôles

### Rôles Disponibles

```typescript
export enum UserRole {
  ADMIN = 'admin',
  STUDENT = 'student'
}
```

### Vérification des Rôles

```typescript
hasRole(role: UserRole): boolean {
  const user = this.getCurrentUser();
  return user?.role === role;
}

hasAnyRole(roles: UserRole[]): boolean {
  const user = this.getCurrentUser();
  return user ? roles.includes(user.role) : false;
}
```

## Guards de Protection

### AuthGuard

Protège les routes qui nécessitent une authentification :

```typescript
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  router.navigate(['/login'], { 
    queryParams: { returnUrl: state.url } 
  });
  return false;
};
```

#### Utilisation

```typescript
{
  path: 'dashboard',
  component: DashboardComponent,
  canActivate: [authGuard]
}
```

### RoleGuard

Protège les routes selon le rôle de l'utilisateur :

```typescript
export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const allowedRoles = route.data['roles'] as UserRole[];
  
  if (authService.hasAnyRole(allowedRoles)) {
    return true;
  }

  router.navigate(['/unauthorized']);
  return false;
};
```

#### Utilisation

```typescript
{
  path: 'students',
  component: StudentsListComponent,
  canActivate: [roleGuard],
  data: { roles: [UserRole.ADMIN] }
}
```

## Flux d'Authentification Complet

### 1. Utilisateur Non Connecté

```
User → /students
  ↓
AuthGuard vérifie isAuthenticated()
  ↓
false → Redirect vers /login
```

### 2. Connexion Réussie

```
User soumet le formulaire
  ↓
AuthService.login(credentials)
  ↓
Vérification des credentials
  ↓
Création de la session
  ↓
Stockage dans LocalStorage
  ↓
Mise à jour des BehaviorSubjects
  ↓
Redirection selon le rôle
```

### 3. Accès à une Route Protégée

```
User → /students
  ↓
AuthGuard vérifie isAuthenticated()
  ↓
true → RoleGuard vérifie le rôle
  ↓
ADMIN → Accès autorisé
STUDENT → Redirect vers /unauthorized
```

## Déconnexion

```typescript
logout(): void {
  localStorage.removeItem('auth_session');
  this.currentUserSubject.next(null);
  this.isAuthenticatedSubject.next(false);
}
```

## Bonnes Pratiques

### ✅ À Faire

1. **Toujours vérifier l'expiration** de la session
2. **Utiliser des Guards** pour protéger les routes
3. **Nettoyer la session** à la déconnexion
4. **Gérer les erreurs** de connexion
5. **Rediriger** après connexion vers la page demandée

### ❌ À Éviter

1. Ne jamais stocker de mots de passe en clair
2. Ne pas faire confiance uniquement au frontend
3. Ne pas oublier de gérer l'expiration
4. Ne pas exposer d'informations sensibles

## Migration vers un Backend Réel

Pour passer à un vrai backend :

### 1. Remplacer les Utilisateurs Mockés

```typescript
// Avant (mock)
private getMockUsers(): User[] { ... }

// Après (API)
login(credentials: LoginCredentials): Observable<User> {
  return this.http.post<AuthResponse>('/api/auth/login', credentials)
    .pipe(
      map(response => response.user),
      tap(user => this.setSession(user))
    );
}
```

### 2. Ajouter un Interceptor

```typescript
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = this.authService.getToken();
    if (token) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }
    return next.handle(req);
  }
}
```

### 3. Gérer le Refresh Token

```typescript
refreshToken(): Observable<string> {
  return this.http.post<{token: string}>('/api/auth/refresh', {
    refreshToken: this.getRefreshToken()
  }).pipe(
    map(response => response.token),
    tap(token => this.updateToken(token))
  );
}
```

## Conclusion

Ce système d'authentification frontend simulé démontre :
- La gestion d'état avec RxJS
- La protection des routes avec Guards
- La gestion des rôles et permissions
- Le stockage de session avec LocalStorage

Il est parfait pour le développement et les démos, mais doit être remplacé par une vraie authentification backend en production.

