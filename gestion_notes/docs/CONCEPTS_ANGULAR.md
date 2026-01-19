# 📚 Récapitulatif des Concepts Angular

Ce document liste tous les concepts Angular importants implémentés dans cette application, avec des exemples concrets tirés du code.

## 1. Architecture Modulaire

### CoreModule
**Localisation:** `src/app/core/core.module.ts`

**Rôle:** Contient les services singleton et les guards utilisés dans toute l'application.

**Contenu:**
- Services globaux (AuthService, StudentService, ModuleService, etc.)
- Guards (AuthGuard, RoleGuard)
- Interceptors (si nécessaire)

**Principe:** Le CoreModule est importé **une seule fois** dans AppModule.

### SharedModule
**Localisation:** `src/app/shared/shared.module.ts`

**Rôle:** Contient les composants, pipes et directives réutilisables.

**Contenu:**
- Composants partagés (ConfirmDialog, LoadingSpinner)
- Pipes personnalisés (GradeColorPipe, AveragePipe)
- Directives personnalisées (HighlightBestDirective)
- Modules Material réexportés

**Principe:** Le SharedModule est importé dans **chaque module** qui en a besoin.

### Feature Modules
**Localisation:** `src/app/features/`

**Rôle:** Modules fonctionnels organisés par domaine métier.

**Exemples:**
- AuthModule (login, unauthorized)
- StudentsModule (liste, détails, formulaire)
- DashboardModule

**Principe:** Chaque feature module encapsule une fonctionnalité complète.

## 2. Standalone Components (Angular 17+)

**Exemple:** `src/app/features/dashboard/dashboard.component.ts`

```typescript
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {}
```

**Avantages:**
- Pas besoin de NgModule
- Imports directs dans le composant
- Lazy loading simplifié
- Meilleure tree-shaking

## 3. Services et Injection de Dépendances

### Service Singleton
**Exemple:** `src/app/core/services/auth.service.ts`

```typescript
@Injectable({
  providedIn: 'root'  // Service singleton global
})
export class AuthService {
  // Une seule instance dans toute l'application
}
```

### Injection dans le Constructeur
```typescript
constructor(
  private authService: AuthService,
  private router: Router
) {}
```

### Injection avec inject() (Angular 14+)
```typescript
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  // ...
};
```

## 4. State Management avec RxJS

### BehaviorSubject Pattern
**Exemple:** `src/app/core/services/student.service.ts`

```typescript
private studentsSubject = new BehaviorSubject<Student[]>([]);
public students$ = this.studentsSubject.asObservable();
```

**Pourquoi:**
- Garde la dernière valeur
- Nouveaux abonnés reçoivent immédiatement la valeur courante
- Parfait pour l'état de l'application

### Mise à Jour de l'État
```typescript
private saveStudents(students: Student[]): void {
  this.studentsSubject.next(students);
  this.storageService.setItem('students', students);
}
```

## 5. Routing et Navigation

### Configuration des Routes
**Fichier:** `src/app/app.routes.ts`

```typescript
export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component') },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] }
];
```

### Lazy Loading
```typescript
{
  path: 'students',
  loadComponent: () => import('./features/students/students-list/students-list.component')
    .then(m => m.StudentsListComponent)
}
```

**Avantage:** Charge le code uniquement quand nécessaire.

### Navigation Programmatique
```typescript
this.router.navigate(['/students', student.id]);
```

## 6. Guards de Protection

### AuthGuard
**Fichier:** `src/app/core/guards/auth.guard.ts`

**Rôle:** Vérifie si l'utilisateur est authentifié.

```typescript
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  if (authService.isAuthenticated()) {
    return true;
  }
  router.navigate(['/login']);
  return false;
};
```

### RoleGuard
**Fichier:** `src/app/core/guards/role.guard.ts`

**Rôle:** Vérifie si l'utilisateur a le rôle requis.

```typescript
export const roleGuard: CanActivateFn = (route, state) => {
  const allowedRoles = route.data['roles'] as UserRole[];
  if (authService.hasAnyRole(allowedRoles)) {
    return true;
  }
  router.navigate(['/unauthorized']);
  return false;
};
```

## 7. Reactive Forms

### FormBuilder
**Exemple:** `src/app/features/students/student-form-dialog/student-form-dialog.component.ts`

```typescript
this.studentForm = this.fb.group({
  name: ['', [Validators.required, Validators.minLength(3)]],
  email: ['', [Validators.required, Validators.email]],
  registrationNumber: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]+$/)]]
});
```

### Validation
```typescript
if (this.studentForm.invalid) {
  this.studentForm.markAllAsTouched();
  return;
}
```

### Affichage des Erreurs
```html
<mat-error *ngIf="studentForm.get('name')?.hasError('required')">
  Le nom est obligatoire
</mat-error>
```

## 8. Communication entre Composants

### Parent → Child (@Input)
```typescript
// Parent
<app-student-detail [student]="selectedStudent"></app-student-detail>

// Child
@Input() student!: Student;
```

### Child → Parent (@Output)
```typescript
// Child
@Output() studentDeleted = new EventEmitter<string>();
this.studentDeleted.emit(studentId);

// Parent
<app-student-list (studentDeleted)="onStudentDeleted($event)"></app-student-list>
```

### Via Service Partagé
```typescript
// Service
private studentsSubject = new BehaviorSubject<Student[]>([]);

// Composant A
this.studentService.create(student);

// Composant B
this.students$ = this.studentService.getAll();
```

## 9. RxJS Operators

### map
```typescript
getById(id: string): Observable<Student | undefined> {
  return this.students$.pipe(
    map(students => students.find(s => s.id === id))
  );
}
```

### switchMap
```typescript
this.route.params.pipe(
  switchMap(params => this.studentService.getById(params['id']))
).subscribe(student => this.student = student);
```

### combineLatest
```typescript
combineLatest([
  this.studentService.getAll(),
  this.moduleService.getAll()
]).pipe(
  map(([students, modules]) => ({ students, modules }))
);
```

### tap
```typescript
login(credentials: LoginCredentials): Observable<User> {
  return of(this.authenticateUser(credentials)).pipe(
    tap(user => this.setSession(user))
  );
}
```

## 10. Pipes Personnalisés

### GradeColorPipe
**Fichier:** `src/app/shared/pipes/grade-color.pipe.ts`

```typescript
@Pipe({ name: 'gradeColor', standalone: true })
export class GradeColorPipe implements PipeTransform {
  transform(grade: number): string {
    if (grade >= 16) return '#4caf50';
    if (grade >= 14) return '#8bc34a';
    if (grade >= 12) return '#ffc107';
    if (grade >= 10) return '#ff9800';
    return '#f44336';
  }
}
```

**Utilisation:**
```html
<span [style.color]="grade | gradeColor">{{ grade }}</span>
```

## 11. Directives Personnalisées

### GradeHighlightDirective
**Fichier:** `src/app/shared/directives/grade-highlight.directive.ts`

```typescript
@Directive({
  selector: '[appGradeHighlight]',
  standalone: true
})
export class GradeHighlightDirective implements OnInit {
  @Input() appGradeHighlight!: number;
  
  ngOnInit(): void {
    const color = this.getColor(this.appGradeHighlight);
    this.el.nativeElement.style.backgroundColor = color;
  }
}
```

**Utilisation:**
```html
<div [appGradeHighlight]="student.average">{{ student.average }}</div>
```

## 12. Angular Material

### Modules Importés
- MatTableModule (tableaux)
- MatButtonModule (boutons)
- MatIconModule (icônes)
- MatDialogModule (dialogues)
- MatFormFieldModule (champs de formulaire)
- MatInputModule (inputs)
- MatCardModule (cartes)
- MatToolbarModule (barre d'outils)
- MatSidenavModule (menu latéral)

### Exemple de Dialogue
```typescript
const dialogRef = this.dialog.open(StudentFormDialogComponent, {
  width: '600px',
  data: { student: this.student }
});

dialogRef.afterClosed().subscribe(result => {
  if (result) {
    // Traitement
  }
});
```

## 13. LocalStorage

### StorageService
**Fichier:** `src/app/core/services/storage.service.ts`

```typescript
setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

getItem<T>(key: string): T | null {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : null;
}
```

## 14. Lifecycle Hooks

### ngOnInit
```typescript
ngOnInit(): void {
  this.loadData();
}
```

### ngOnDestroy
```typescript
ngOnDestroy(): void {
  this.destroy$.next();
  this.destroy$.complete();
}
```

### ngOnChanges
```typescript
ngOnChanges(changes: SimpleChanges): void {
  if (changes['student']) {
    this.updateView();
  }
}
```

## 15. Async Pipe

**Avantage:** Gère automatiquement subscribe/unsubscribe.

```html
<div *ngFor="let student of students$ | async">
  {{ student.name }}
</div>
```

## Conclusion

Cette application démontre **tous les concepts Angular essentiels** pour un développeur professionnel :

✅ Architecture modulaire
✅ Services et DI
✅ State management avec RxJS
✅ Routing et Guards
✅ Reactive Forms
✅ Communication entre composants
✅ Pipes et Directives personnalisés
✅ Angular Material
✅ LocalStorage
✅ Authentification simulée
✅ Role-based access control

Chaque concept est implémenté de manière professionnelle et peut servir de référence pour vos futurs projets Angular.

