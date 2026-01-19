# 🔧 Guide des Services Angular

## Introduction

Les **Services** sont des classes Angular qui encapsulent la logique métier et la gestion des données. Ils sont injectables et peuvent être partagés entre plusieurs composants.

## Pourquoi Utiliser des Services ?

### Avantages

✅ **Réutilisabilité** : Un service peut être utilisé par plusieurs composants
✅ **Séparation des responsabilités** : La logique métier est séparée de la présentation
✅ **Testabilité** : Les services sont faciles à tester unitairement
✅ **Singleton** : Un service avec `providedIn: 'root'` est un singleton
✅ **State Management** : Gestion centralisée de l'état avec RxJS

## Architecture des Services

### 1. StorageService

Service de base pour gérer le LocalStorage de manière typée.

```typescript
@Injectable({
  providedIn: 'root'
})
export class StorageService {
  setItem<T>(key: string, value: T): void {
    const serializedValue = JSON.stringify(value);
    localStorage.setItem(key, serializedValue);
  }

  getItem<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }
}
```

#### Utilisation

```typescript
// Sauvegarder
this.storageService.setItem('students', students);

// Récupérer
const students = this.storageService.getItem<Student[]>('students');
```

### 2. StudentService

Service CRUD complet pour la gestion des étudiants.

#### Pattern BehaviorSubject

```typescript
private studentsSubject = new BehaviorSubject<Student[]>([]);
public students$ = this.studentsSubject.asObservable();
```

**Pourquoi ce pattern ?**

1. **BehaviorSubject** : Garde la dernière valeur et la fournit aux nouveaux abonnés
2. **Observable public** : Les composants ne peuvent que s'abonner, pas modifier directement
3. **Encapsulation** : Le service contrôle totalement l'état

#### Méthodes CRUD

```typescript
// CREATE
create(formData: StudentFormData): Observable<Student> {
  const newStudent: Student = {
    id: this.generateId(),
    ...formData,
    modules: []
  };
  const students = [...this.studentsSubject.value, newStudent];
  this.saveStudents(students);
  return this.getById(newStudent.id);
}

// READ
getAll(): Observable<Student[]> {
  return this.students$;
}

getById(id: string): Observable<Student | undefined> {
  return this.students$.pipe(
    map(students => students.find(s => s.id === id))
  );
}

// UPDATE
update(id: string, formData: Partial<StudentFormData>): Observable<Student | undefined> {
  const students = this.studentsSubject.value.map(student =>
    student.id === id ? { ...student, ...formData } : student
  );
  this.saveStudents(students);
  return this.getById(id);
}

// DELETE
delete(id: string): Observable<boolean> {
  const students = this.studentsSubject.value.filter(s => s.id !== id);
  this.saveStudents(students);
  return of(true);
}
```

#### Méthodes Métier

```typescript
getStudentStats(studentId: string): Observable<StudentStats | undefined> {
  return this.getById(studentId).pipe(
    map(student => {
      if (!student) return undefined;

      // Calcul de la moyenne générale
      const moduleAverages = student.modules.map(module => {
        const totalGrades = module.controls.reduce((sum, control) => 
          sum + (control.grade * (control.coefficient || 1)), 0
        );
        const totalCoefficients = module.controls.reduce((sum, control) => 
          sum + (control.coefficient || 1), 0
        );
        return totalCoefficients > 0 ? totalGrades / totalCoefficients : 0;
      });

      const totalWeightedAverage = student.modules.reduce((sum, module, index) => {
        return sum + (moduleAverages[index] * module.coefficient);
      }, 0);

      const totalCoefficients = student.modules.reduce((sum, module) => 
        sum + module.coefficient, 0
      );

      const generalAverage = totalCoefficients > 0 ? 
        totalWeightedAverage / totalCoefficients : 0;

      return {
        studentId: student.id,
        studentName: student.name,
        generalAverage: Math.round(generalAverage * 100) / 100,
        totalModules: student.modules.length,
        passedModules: moduleAverages.filter(avg => avg >= 10).length,
        failedModules: moduleAverages.filter(avg => avg < 10).length
      };
    })
  );
}
```

### 3. ModuleService

Service pour gérer les modules académiques.

```typescript
@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  private modulesSubject = new BehaviorSubject<Module[]>([]);
  public modules$ = this.modulesSubject.asObservable();

  // Méthodes CRUD similaires à StudentService
  
  // Méthode spécifique : Récupérer par semestre
  getBySemester(semester: number): Observable<Module[]> {
    return this.modules$.pipe(
      map(modules => modules.filter(m => m.semester === semester))
    );
  }
}
```

### 4. ControlService

Service pour gérer les contrôles/notes.

```typescript
@Injectable({
  providedIn: 'root'
})
export class ControlService {
  private controlsSubject = new BehaviorSubject<Control[]>([]);
  public controls$ = this.controlsSubject.asObservable();

  // Récupérer les contrôles d'un module
  getByModuleId(moduleId: string): Observable<Control[]> {
    return this.controls$.pipe(
      map(controls => controls.filter(c => c.moduleId === moduleId))
    );
  }

  // Calculer la moyenne d'un module
  getModuleAverage(moduleId: string): Observable<number> {
    return this.getByModuleId(moduleId).pipe(
      map(controls => {
        if (controls.length === 0) return 0;

        const totalGrades = controls.reduce((sum, control) => 
          sum + (control.grade * (control.coefficient || 1)), 0
        );
        const totalCoefficients = controls.reduce((sum, control) => 
          sum + (control.coefficient || 1), 0
        );

        return totalCoefficients > 0 ? 
          Math.round((totalGrades / totalCoefficients) * 100) / 100 : 0;
      })
    );
  }
}
```

## Injection de Dépendances

### Dans le Constructeur

```typescript
constructor(
  private studentService: StudentService,
  private moduleService: ModuleService,
  private authService: AuthService
) {}
```

### Avec inject() (Angular 14+)

```typescript
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  // ...
};
```

## Communication entre Composants via Services

### Scénario : Mise à jour automatique

```typescript
// Composant A : Ajoute un étudiant
this.studentService.create(formData).subscribe();

// Composant B : Liste des étudiants (s'abonne à students$)
this.students$ = this.studentService.getAll();
```

Quand le Composant A ajoute un étudiant :
1. Le service met à jour le BehaviorSubject
2. Tous les composants abonnés à `students$` reçoivent la nouvelle liste
3. Le Composant B se met à jour automatiquement

## RxJS dans les Services

### Operators Utilisés

#### map
Transforme les données :
```typescript
getById(id: string): Observable<Student | undefined> {
  return this.students$.pipe(
    map(students => students.find(s => s.id === id))
  );
}
```

#### tap
Effets de bord (logging, etc.) :
```typescript
login(credentials: LoginCredentials): Observable<User> {
  return of(this.authenticateUser(credentials)).pipe(
    tap(user => console.log('User logged in:', user)),
    tap(user => this.setSession(user))
  );
}
```

#### switchMap
Change de flux observable :
```typescript
this.route.params.pipe(
  switchMap(params => this.studentService.getById(params['id']))
).subscribe(student => {
  this.student = student;
});
```

#### combineLatest
Combine plusieurs observables :
```typescript
combineLatest([
  this.studentService.getAll(),
  this.moduleService.getAll()
]).pipe(
  map(([students, modules]) => {
    // Traitement combiné
  })
);
```

## Bonnes Pratiques

### ✅ À Faire

1. **Utiliser providedIn: 'root'** pour les services globaux
2. **Exposer des Observables**, pas des BehaviorSubjects
3. **Typer fortement** les retours de méthodes
4. **Gérer les erreurs** avec catchError
5. **Unsubscribe** dans ngOnDestroy (ou utiliser async pipe)

### ❌ À Éviter

1. Ne pas manipuler le DOM dans un service
2. Ne pas exposer directement les BehaviorSubjects
3. Ne pas oublier de gérer les erreurs
4. Ne pas faire de logique de présentation dans les services

## Exemple Complet d'Utilisation

### Dans le Composant

```typescript
export class StudentsListComponent implements OnInit {
  students$!: Observable<Student[]>;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students$ = this.studentService.getAll();
  }

  deleteStudent(id: string): void {
    this.studentService.delete(id).subscribe({
      next: () => console.log('Deleted'),
      error: (err) => console.error('Error:', err)
    });
  }
}
```

### Dans le Template

```html
<div *ngFor="let student of students$ | async">
  {{ student.name }}
</div>
```

L'utilisation du **async pipe** :
- S'abonne automatiquement
- Se désabonne automatiquement
- Gère le loading state

## Conclusion

Les services Angular sont essentiels pour :
- Centraliser la logique métier
- Gérer l'état de l'application
- Partager des données entre composants
- Communiquer avec des APIs (ou LocalStorage)

Maîtriser les services et RxJS est crucial pour développer des applications Angular robustes et maintenables.

