# 🔄 Migration vers un Backend Réel

Ce guide explique comment migrer l'application d'un système LocalStorage vers un backend réel avec API REST.

## 📋 Table des Matières

1. [Vue d'ensemble](#vue-densemble)
2. [Choix du Backend](#choix-du-backend)
3. [Configuration Angular](#configuration-angular)
4. [Migration des Services](#migration-des-services)
5. [Authentification JWT](#authentification-jwt)
6. [Gestion des Erreurs](#gestion-des-erreurs)
7. [Interceptors HTTP](#interceptors-http)
8. [Checklist de Migration](#checklist-de-migration)

---

## Vue d'ensemble

### Architecture Actuelle (LocalStorage)
```
Component → Service → LocalStorage
```

### Architecture Cible (Backend API)
```
Component → Service → HttpClient → Backend API → Database
```

---

## Choix du Backend

### Options Recommandées

#### 1. NestJS (Node.js + TypeScript)
**Avantages:**
- Même langage que le frontend (TypeScript)
- Architecture similaire à Angular
- Excellent pour les développeurs Angular

**Installation:**
```bash
npm i -g @nestjs/cli
nest new gestion-notes-backend
```

#### 2. Spring Boot (Java)
**Avantages:**
- Robuste et scalable
- Excellent pour les applications d'entreprise
- Grande communauté

#### 3. Express.js (Node.js)
**Avantages:**
- Simple et léger
- Rapide à mettre en place
- Flexible

#### 4. Django/FastAPI (Python)
**Avantages:**
- Rapide à développer
- Excellent ORM
- Bonne documentation

---

## Configuration Angular

### 1. Installer HttpClient

HttpClient est déjà inclus dans Angular, il suffit de le configurer.

**app.config.ts:**
```typescript
import { provideHttpClient, withInterceptors } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
    importProvidersFrom(CoreModule)
  ]
};
```

### 2. Configurer les URLs d'API

**src/environments/environment.ts:**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  endpoints: {
    auth: {
      login: '/auth/login',
      logout: '/auth/logout',
      refresh: '/auth/refresh'
    },
    students: '/students',
    modules: '/modules',
    controls: '/controls'
  }
};
```

**src/environments/environment.prod.ts:**
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.votre-domaine.com/api',
  endpoints: {
    // ... mêmes endpoints
  }
};
```

---

## Migration des Services

### Exemple: StudentService

#### Avant (LocalStorage)
```typescript
@Injectable({ providedIn: 'root' })
export class StudentService {
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  public students$ = this.studentsSubject.asObservable();

  constructor(private storageService: StorageService) {
    this.loadStudents();
  }

  private loadStudents(): void {
    const students = this.storageService.getItem<Student[]>('students') || [];
    this.studentsSubject.next(students);
  }

  getAll(): Observable<Student[]> {
    return this.students$;
  }

  create(student: Student): Observable<Student> {
    const students = this.studentsSubject.value;
    students.push(student);
    this.storageService.setItem('students', students);
    this.studentsSubject.next(students);
    return of(student);
  }
}
```

#### Après (Backend API)
```typescript
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  public students$ = this.studentsSubject.asObservable();
  
  private apiUrl = `${environment.apiUrl}${environment.endpoints.students}`;

  constructor(private http: HttpClient) {
    this.loadStudents();
  }

  private loadStudents(): void {
    this.http.get<Student[]>(this.apiUrl).subscribe({
      next: (students) => this.studentsSubject.next(students),
      error: (error) => console.error('Error loading students:', error)
    });
  }

  getAll(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl).pipe(
      tap(students => this.studentsSubject.next(students))
    );
  }

  getById(id: string): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}/${id}`);
  }

  create(student: StudentFormData): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student).pipe(
      tap(newStudent => {
        const students = [...this.studentsSubject.value, newStudent];
        this.studentsSubject.next(students);
      })
    );
  }

  update(id: string, student: StudentFormData): Observable<Student> {
    return this.http.put<Student>(`${this.apiUrl}/${id}`, student).pipe(
      tap(updatedStudent => {
        const students = this.studentsSubject.value.map(s =>
          s.id === id ? updatedStudent : s
        );
        this.studentsSubject.next(students);
      })
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const students = this.studentsSubject.value.filter(s => s.id !== id);
        this.studentsSubject.next(students);
      })
    );
  }
}
```

---

## Authentification JWT

### 1. AuthService avec JWT

```typescript
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';

interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private apiUrl = `${environment.apiUrl}${environment.endpoints.auth.login}`;

  constructor(
    private http: HttpClient,
    private storageService: StorageService
  ) {
    this.loadSession();
  }

  login(credentials: LoginCredentials): Observable<User> {
    return this.http.post<LoginResponse>(this.apiUrl, credentials).pipe(
      map(response => {
        // Stocker les tokens
        this.storageService.setItem('access_token', response.accessToken);
        this.storageService.setItem('refresh_token', response.refreshToken);
        this.storageService.setItem('current_user', response.user);
        
        this.currentUserSubject.next(response.user);
        return response.user;
      })
    );
  }

  logout(): void {
    this.http.post(`${environment.apiUrl}${environment.endpoints.auth.logout}`, {})
      .subscribe({
        complete: () => {
          this.clearSession();
        }
      });
  }

  refreshToken(): Observable<string> {
    const refreshToken = this.storageService.getItem<string>('refresh_token');
    
    return this.http.post<{ accessToken: string }>(
      `${environment.apiUrl}${environment.endpoints.auth.refresh}`,
      { refreshToken }
    ).pipe(
      map(response => {
        this.storageService.setItem('access_token', response.accessToken);
        return response.accessToken;
      })
    );
  }

  getToken(): string | null {
    return this.storageService.getItem<string>('access_token');
  }

  private clearSession(): void {
    this.storageService.removeItem('access_token');
    this.storageService.removeItem('refresh_token');
    this.storageService.removeItem('current_user');
    this.currentUserSubject.next(null);
  }
}
```

---

## Interceptors HTTP

### 1. Auth Interceptor (Ajouter le Token)

**src/app/core/interceptors/auth.interceptor.ts:**
```typescript
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '@core/services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};
```

### 2. Error Interceptor (Gérer les Erreurs)

**src/app/core/interceptors/error.interceptor.ts:**
```typescript
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Une erreur est survenue';

      if (error.error instanceof ErrorEvent) {
        // Erreur côté client
        errorMessage = `Erreur: ${error.error.message}`;
      } else {
        // Erreur côté serveur
        switch (error.status) {
          case 401:
            errorMessage = 'Non autorisé. Veuillez vous reconnecter.';
            router.navigate(['/login']);
            break;
          case 403:
            errorMessage = 'Accès interdit.';
            router.navigate(['/unauthorized']);
            break;
          case 404:
            errorMessage = 'Ressource non trouvée.';
            break;
          case 500:
            errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
            break;
          default:
            errorMessage = error.error?.message || errorMessage;
        }
      }

      snackBar.open(errorMessage, 'Fermer', {
        duration: 5000,
        horizontalPosition: 'end',
        verticalPosition: 'top'
      });

      return throwError(() => error);
    })
  );
};
```

### 3. Loading Interceptor (Indicateur de Chargement)

**src/app/core/interceptors/loading.interceptor.ts:**
```typescript
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from '@core/services/loading.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);
  
  loadingService.show();

  return next(req).pipe(
    finalize(() => loadingService.hide())
  );
};
```

**src/app/core/services/loading.service.ts:**
```typescript
@Injectable({ providedIn: 'root' })
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  show(): void {
    this.loadingSubject.next(true);
  }

  hide(): void {
    this.loadingSubject.next(false);
  }
}
```

---

## Gestion des Erreurs

### Service de Gestion d'Erreurs

**src/app/core/services/error-handler.service.ts:**
```typescript
@Injectable({ providedIn: 'root' })
export class ErrorHandlerService {
  constructor(private snackBar: MatSnackBar) {}

  handleError(error: HttpErrorResponse): void {
    let message = 'Une erreur est survenue';

    if (error.error?.message) {
      message = error.error.message;
    } else if (error.message) {
      message = error.message;
    }

    this.snackBar.open(message, 'Fermer', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }
}
```

---

## Checklist de Migration

### Backend

- [ ] Créer le projet backend
- [ ] Configurer la base de données
- [ ] Créer les modèles/entités
- [ ] Implémenter les endpoints API
- [ ] Ajouter l'authentification JWT
- [ ] Configurer CORS
- [ ] Ajouter la validation
- [ ] Tester les endpoints (Postman/Insomnia)

### Frontend

- [ ] Configurer HttpClient
- [ ] Créer les environments (dev/prod)
- [ ] Migrer AuthService
- [ ] Migrer StudentService
- [ ] Migrer ModuleService
- [ ] Migrer ControlService
- [ ] Créer les interceptors (auth, error, loading)
- [ ] Gérer les erreurs HTTP
- [ ] Ajouter un indicateur de chargement
- [ ] Tester toutes les fonctionnalités
- [ ] Gérer les cas d'erreur
- [ ] Optimiser les performances (caching, etc.)

### Tests

- [ ] Tester le login/logout
- [ ] Tester les CRUD operations
- [ ] Tester la gestion des erreurs
- [ ] Tester les guards avec le backend
- [ ] Tester le refresh token
- [ ] Tester les cas limites

---

## Exemple de Backend NestJS

### Structure Minimale

```
backend/
├── src/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   └── jwt.strategy.ts
│   ├── students/
│   │   ├── students.controller.ts
│   │   ├── students.service.ts
│   │   ├── students.module.ts
│   │   └── student.entity.ts
│   ├── modules/
│   └── controls/
└── main.ts
```

### Exemple de Controller

```typescript
@Controller('students')
@UseGuards(JwtAuthGuard)
export class StudentsController {
  constructor(private studentsService: StudentsService) {}

  @Get()
  findAll(): Promise<Student[]> {
    return this.studentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Student> {
    return this.studentsService.findOne(id);
  }

  @Post()
  create(@Body() createStudentDto: CreateStudentDto): Promise<Student> {
    return this.studentsService.create(createStudentDto);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateStudentDto: UpdateStudentDto
  ): Promise<Student> {
    return this.studentsService.update(id, updateStudentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.studentsService.remove(id);
  }
}
```

---

## Ressources Utiles

### Documentation
- [Angular HttpClient](https://angular.io/guide/http)
- [NestJS Documentation](https://docs.nestjs.com/)
- [JWT.io](https://jwt.io/)

### Tutoriels
- [Angular + NestJS Full Stack](https://www.youtube.com/results?search_query=angular+nestjs+tutorial)
- [JWT Authentication](https://www.youtube.com/results?search_query=jwt+authentication+angular)

---

**Bonne migration ! 🚀**

