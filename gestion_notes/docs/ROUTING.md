# 🗺️ Guide du Routing Angular

## Introduction

Le **Router Angular** permet de naviguer entre différentes vues de l'application sans recharger la page (SPA - Single Page Application).

## Configuration de Base

### app.routes.ts

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'students', component: StudentsListComponent },
  { path: 'students/:id', component: StudentDetailComponent },
  { path: '**', redirectTo: '/dashboard' } // Route 404
];
```

### Bootstrap

```typescript
// app.config.ts
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes)
  ]
};
```

### Template

```typescript
// app.component.ts
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>'
})
export class AppComponent {}
```

## Types de Routes

### Route Simple

```typescript
{ path: 'dashboard', component: DashboardComponent }
```

### Route avec Paramètre

```typescript
{ path: 'students/:id', component: StudentDetailComponent }
```

Accès au paramètre :
```typescript
export class StudentDetailComponent implements OnInit {
  constructor(private route: ActivatedRoute) {}
  
  ngOnInit(): void {
    // Méthode 1 : Snapshot (valeur unique)
    const id = this.route.snapshot.params['id'];
    
    // Méthode 2 : Observable (réactif)
    this.route.params.subscribe(params => {
      const id = params['id'];
    });
  }
}
```

### Route avec Query Params

```typescript
// Navigation
this.router.navigate(['/students'], { 
  queryParams: { page: 1, sort: 'name' } 
});

// URL: /students?page=1&sort=name

// Lecture
this.route.queryParams.subscribe(params => {
  const page = params['page'];
  const sort = params['sort'];
});
```

### Routes Enfants

```typescript
{
  path: 'students',
  component: StudentsLayoutComponent,
  children: [
    { path: '', component: StudentsListComponent },
    { path: ':id', component: StudentDetailComponent },
    { path: ':id/edit', component: StudentEditComponent }
  ]
}
```

### Redirection

```typescript
{ path: '', redirectTo: '/dashboard', pathMatch: 'full' }
```

**pathMatch:**
- `'full'` : Le chemin complet doit correspondre
- `'prefix'` : Le début du chemin doit correspondre

### Route 404

```typescript
{ path: '**', component: NotFoundComponent }
```

⚠️ **Important** : Toujours mettre cette route en dernier !

## Lazy Loading

Le **Lazy Loading** charge les modules uniquement quand nécessaire, améliorant les performances.

### Avec loadComponent (Standalone)

```typescript
{
  path: 'students',
  loadComponent: () => import('./features/students/students-list/students-list.component')
    .then(m => m.StudentsListComponent)
}
```

### Avec loadChildren (Module)

```typescript
{
  path: 'students',
  loadChildren: () => import('./features/students/students.module')
    .then(m => m.StudentsModule)
}
```

## Navigation

### Navigation Programmatique

```typescript
export class MyComponent {
  constructor(private router: Router) {}
  
  // Navigation simple
  goToStudents(): void {
    this.router.navigate(['/students']);
  }
  
  // Navigation avec paramètre
  goToStudent(id: string): void {
    this.router.navigate(['/students', id]);
  }
  
  // Navigation avec query params
  goToStudentsPage(page: number): void {
    this.router.navigate(['/students'], { 
      queryParams: { page } 
    });
  }
  
  // Navigation relative
  goToEdit(): void {
    this.router.navigate(['edit'], { relativeTo: this.route });
  }
  
  // Navigation avec state
  goToStudentWithState(student: Student): void {
    this.router.navigate(['/students', student.id], {
      state: { student }
    });
  }
}
```

### Navigation dans le Template

```html
<!-- Lien simple -->
<a routerLink="/students">Étudiants</a>

<!-- Lien avec paramètre -->
<a [routerLink]="['/students', student.id]">Détails</a>

<!-- Lien avec query params -->
<a [routerLink]="['/students']" [queryParams]="{page: 1}">Page 1</a>

<!-- Lien relatif -->
<a routerLink="edit">Éditer</a>

<!-- Classe active -->
<a routerLink="/students" routerLinkActive="active">Étudiants</a>

<!-- Classe active exacte -->
<a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
  Accueil
</a>
```

## Guards

Les **Guards** protègent les routes selon certaines conditions.

### Types de Guards

1. **CanActivate** : Peut-on activer la route ?
2. **CanActivateChild** : Peut-on activer les routes enfants ?
3. **CanDeactivate** : Peut-on quitter la route ?
4. **CanLoad** : Peut-on charger le module ?
5. **Resolve** : Pré-charger des données

### AuthGuard (CanActivate)

```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Redirection avec returnUrl
  router.navigate(['/login'], { 
    queryParams: { returnUrl: state.url } 
  });
  return false;
};
```

**Utilisation :**
```typescript
{
  path: 'dashboard',
  component: DashboardComponent,
  canActivate: [authGuard]
}
```

### RoleGuard

```typescript
export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  const allowedRoles = route.data['roles'] as UserRole[];
  
  if (authService.hasAnyRole(allowedRoles)) {
    return true;
  }
  
  router.navigate(['/unauthorized']);
  return false;
};
```

**Utilisation :**
```typescript
{
  path: 'students',
  component: StudentsListComponent,
  canActivate: [authGuard, roleGuard],
  data: { roles: [UserRole.ADMIN] }
}
```

### CanDeactivate (Unsaved Changes)

```typescript
export interface CanComponentDeactivate {
  canDeactivate: () => boolean | Observable<boolean>;
}

export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {
  return component.canDeactivate ? component.canDeactivate() : true;
};
```

**Composant :**
```typescript
export class StudentFormComponent implements CanComponentDeactivate {
  hasUnsavedChanges = false;
  
  canDeactivate(): boolean {
    if (this.hasUnsavedChanges) {
      return confirm('Vous avez des modifications non sauvegardées. Voulez-vous vraiment quitter ?');
    }
    return true;
  }
}
```

### Resolver (Pré-chargement)

```typescript
export const studentResolver: ResolveFn<Student | undefined> = (route) => {
  const studentService = inject(StudentService);
  const id = route.params['id'];
  return studentService.getById(id);
};
```

**Route :**
```typescript
{
  path: 'students/:id',
  component: StudentDetailComponent,
  resolve: { student: studentResolver }
}
```

**Composant :**
```typescript
ngOnInit(): void {
  this.route.data.subscribe(data => {
    this.student = data['student'];
  });
}
```

## ActivatedRoute

### Propriétés Utiles

```typescript
export class MyComponent {
  constructor(private route: ActivatedRoute) {}
  
  ngOnInit(): void {
    // Paramètres de route
    this.route.params.subscribe(params => {
      const id = params['id'];
    });
    
    // Query params
    this.route.queryParams.subscribe(params => {
      const page = params['page'];
    });
    
    // Fragment (#section)
    this.route.fragment.subscribe(fragment => {
      console.log(fragment);
    });
    
    // Data
    this.route.data.subscribe(data => {
      const roles = data['roles'];
    });
    
    // URL
    this.route.url.subscribe(url => {
      console.log(url);
    });
  }
}
```

## Router Events

Écouter les événements de navigation :

```typescript
export class AppComponent {
  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        console.log('Navigation started');
      }
      if (event instanceof NavigationEnd) {
        console.log('Navigation ended');
      }
      if (event instanceof NavigationError) {
        console.error('Navigation error:', event.error);
      }
    });
  }
}
```

## Stratégies de Routing

### PathLocationStrategy (par défaut)

URLs : `http://localhost:4200/students/123`

### HashLocationStrategy

URLs : `http://localhost:4200/#/students/123`

```typescript
import { provideRouter, withHashLocation } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withHashLocation())
  ]
};
```

## Bonnes Pratiques

### ✅ À Faire

1. **Utiliser lazy loading** pour les gros modules
2. **Protéger les routes** avec des guards
3. **Gérer les erreurs** de navigation
4. **Utiliser des resolvers** pour pré-charger les données
5. **Typer les paramètres** de route

### ❌ À Éviter

1. Ne pas oublier la route 404
2. Ne pas mettre de logique métier dans les guards
3. Ne pas oublier de unsubscribe des params
4. Ne pas utiliser window.location pour naviguer

## Conclusion

Le Router Angular offre :
- Navigation SPA fluide
- Lazy loading pour les performances
- Guards pour la sécurité
- Resolvers pour le pré-chargement

Maîtriser le routing est essentiel pour créer des applications Angular professionnelles.

