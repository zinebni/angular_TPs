# 🧩 Guide des Composants Angular

## Introduction

Les **Composants** sont les briques de base d'une application Angular. Chaque composant contrôle une partie de l'écran appelée "vue".

## Anatomie d'un Composant

Un composant Angular se compose de 4 fichiers :

```
student-list/
├── student-list.component.ts      # Logique TypeScript
├── student-list.component.html    # Template HTML
├── student-list.component.scss    # Styles CSS/SCSS
└── student-list.component.spec.ts # Tests unitaires
```

### Structure de Base

```typescript
@Component({
  selector: 'app-student-list',      // Nom du tag HTML
  standalone: true,                   // Composant standalone (Angular 17+)
  imports: [CommonModule, SharedModule], // Modules importés
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
  // Propriétés
  students: Student[] = [];
  
  // Injection de dépendances
  constructor(private studentService: StudentService) {}
  
  // Lifecycle hook
  ngOnInit(): void {
    this.loadStudents();
  }
  
  // Méthodes
  loadStudents(): void {
    this.studentService.getAll().subscribe(students => {
      this.students = students;
    });
  }
}
```

## Lifecycle Hooks

Angular appelle des méthodes spécifiques à différents moments du cycle de vie d'un composant.

### Ordre d'Exécution

```
1. constructor()        → Injection de dépendances
2. ngOnChanges()       → Quand @Input() change
3. ngOnInit()          → Initialisation (1 fois)
4. ngDoCheck()         → Détection de changements
5. ngAfterContentInit() → Après projection de contenu
6. ngAfterContentChecked() → Après vérification du contenu
7. ngAfterViewInit()   → Après initialisation de la vue
8. ngAfterViewChecked() → Après vérification de la vue
9. ngOnDestroy()       → Avant destruction
```

### Les Plus Utilisés

#### ngOnInit()
```typescript
ngOnInit(): void {
  // Initialisation du composant
  // Chargement des données
  this.loadData();
}
```

**Quand l'utiliser ?**
- Chargement initial des données
- Initialisation de propriétés complexes
- Abonnement aux observables

#### ngOnDestroy()
```typescript
ngOnDestroy(): void {
  // Nettoyage
  this.subscription.unsubscribe();
}
```

**Quand l'utiliser ?**
- Désabonnement des observables
- Nettoyage des timers
- Libération de ressources

#### ngOnChanges()
```typescript
ngOnChanges(changes: SimpleChanges): void {
  if (changes['student']) {
    console.log('Student changed:', changes['student'].currentValue);
  }
}
```

**Quand l'utiliser ?**
- Réagir aux changements d'@Input()
- Recalculer des valeurs dérivées

## Communication entre Composants

### 1. Parent → Child avec @Input()

#### Parent Component
```typescript
export class ParentComponent {
  selectedStudent: Student = {...};
}
```

```html
<app-student-detail [student]="selectedStudent"></app-student-detail>
```

#### Child Component
```typescript
export class StudentDetailComponent {
  @Input() student!: Student;
}
```

```html
<h2>{{ student.name }}</h2>
```

### 2. Child → Parent avec @Output()

#### Child Component
```typescript
export class StudentFormComponent {
  @Output() studentCreated = new EventEmitter<Student>();
  
  onSubmit(): void {
    const newStudent = {...};
    this.studentCreated.emit(newStudent);
  }
}
```

```html
<button (click)="onSubmit()">Créer</button>
```

#### Parent Component
```typescript
export class ParentComponent {
  onStudentCreated(student: Student): void {
    console.log('New student:', student);
  }
}
```

```html
<app-student-form (studentCreated)="onStudentCreated($event)"></app-student-form>
```

### 3. Communication via Service

Pour des composants non liés (siblings, etc.) :

```typescript
// Service
@Injectable({ providedIn: 'root' })
export class MessageService {
  private messageSubject = new BehaviorSubject<string>('');
  message$ = this.messageSubject.asObservable();
  
  sendMessage(message: string): void {
    this.messageSubject.next(message);
  }
}

// Composant A (émetteur)
this.messageService.sendMessage('Hello!');

// Composant B (récepteur)
this.messageService.message$.subscribe(msg => {
  console.log(msg);
});
```

## Data Binding

### 1. Interpolation {{ }}

```html
<h1>{{ student.name }}</h1>
<p>Moyenne: {{ student.average | number:'1.2-2' }}</p>
```

### 2. Property Binding []

```html
<img [src]="student.avatar">
<button [disabled]="isLoading">Enregistrer</button>
```

### 3. Event Binding ()

```html
<button (click)="deleteStudent()">Supprimer</button>
<input (input)="onSearch($event)">
```

### 4. Two-Way Binding [()]

```html
<input [(ngModel)]="student.name">
```

Équivalent à :
```html
<input [ngModel]="student.name" (ngModelChange)="student.name = $event">
```

## Directives Structurelles

### *ngIf

```html
<!-- Simple -->
<div *ngIf="student">
  {{ student.name }}
</div>

<!-- Avec else -->
<div *ngIf="students.length > 0; else noStudents">
  <p>{{ students.length }} étudiants</p>
</div>
<ng-template #noStudents>
  <p>Aucun étudiant</p>
</ng-template>

<!-- Avec as (Angular 13+) -->
<div *ngIf="student$ | async as student">
  {{ student.name }}
</div>
```

### *ngFor

```html
<!-- Basique -->
<div *ngFor="let student of students">
  {{ student.name }}
</div>

<!-- Avec index -->
<div *ngFor="let student of students; let i = index">
  {{ i + 1 }}. {{ student.name }}
</div>

<!-- Avec trackBy (performance) -->
<div *ngFor="let student of students; trackBy: trackByStudentId">
  {{ student.name }}
</div>
```

```typescript
trackByStudentId(index: number, student: Student): string {
  return student.id;
}
```

### *ngSwitch

```html
<div [ngSwitch]="student.status">
  <p *ngSwitchCase="'active'">Actif</p>
  <p *ngSwitchCase="'inactive'">Inactif</p>
  <p *ngSwitchDefault>Inconnu</p>
</div>
```

## Directives d'Attribut

### ngClass

```html
<!-- Objet -->
<div [ngClass]="{'active': isActive, 'disabled': isDisabled}">

<!-- Tableau -->
<div [ngClass]="['class1', 'class2']">

<!-- String -->
<div [ngClass]="'my-class'">
```

### ngStyle

```html
<div [ngStyle]="{'color': textColor, 'font-size': fontSize + 'px'}">
```

## Pipes

### Pipes Natifs

```html
<!-- Date -->
{{ today | date:'dd/MM/yyyy' }}

<!-- Number -->
{{ price | number:'1.2-2' }}

<!-- Currency -->
{{ price | currency:'EUR' }}

<!-- Uppercase/Lowercase -->
{{ name | uppercase }}

<!-- JSON (debug) -->
{{ student | json }}

<!-- Async -->
{{ students$ | async }}
```

### Pipes Personnalisés

```typescript
@Pipe({
  name: 'gradeColor',
  standalone: true
})
export class GradeColorPipe implements PipeTransform {
  transform(grade: number): string {
    return grade >= 10 ? 'green' : 'red';
  }
}
```

```html
<span [style.color]="grade | gradeColor">{{ grade }}</span>
```

## Template Reference Variables

```html
<!-- Référence à un élément -->
<input #nameInput type="text">
<button (click)="console.log(nameInput.value)">Log</button>

<!-- Référence à un composant -->
<app-student-form #studentForm></app-student-form>
<button (click)="studentForm.submit()">Submit</button>
```

## ViewChild et ContentChild

### ViewChild

Accéder à un élément enfant dans le template :

```typescript
@ViewChild('nameInput') nameInput!: ElementRef;

ngAfterViewInit(): void {
  this.nameInput.nativeElement.focus();
}
```

### ContentChild

Accéder au contenu projeté :

```typescript
@ContentChild('header') header!: ElementRef;
```

## Standalone Components (Angular 17+)

### Avantages

✅ Pas besoin de NgModule
✅ Imports directs dans le composant
✅ Lazy loading simplifié
✅ Meilleure tree-shaking

### Exemple

```typescript
@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    GradeColorPipe
  ],
  templateUrl: './student-list.component.html'
})
export class StudentListComponent {}
```

## Bonnes Pratiques

### ✅ À Faire

1. **Un composant = une responsabilité**
2. **Utiliser OnPush** pour les performances
3. **Préférer async pipe** aux subscriptions manuelles
4. **Typer fortement** les propriétés
5. **Utiliser trackBy** dans *ngFor
6. **Désabonner** dans ngOnDestroy

### ❌ À Éviter

1. Ne pas mettre de logique métier dans les composants
2. Ne pas manipuler le DOM directement
3. Ne pas oublier de désabonner
4. Ne pas créer de composants trop gros

## Exemple Complet

```typescript
@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit, OnDestroy {
  // Propriétés
  students$!: Observable<Student[]>;
  selectedStudent: Student | null = null;
  
  // Subscriptions
  private destroy$ = new Subject<void>();
  
  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadStudents();
  }
  
  loadStudents(): void {
    this.students$ = this.studentService.getAll();
  }
  
  onStudentClick(student: Student): void {
    this.selectedStudent = student;
    this.router.navigate(['/students', student.id]);
  }
  
  trackByStudentId(index: number, student: Student): string {
    return student.id;
  }
  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

## Conclusion

Les composants sont au cœur d'Angular. Maîtriser :
- Les lifecycle hooks
- La communication entre composants
- Le data binding
- Les directives

...est essentiel pour créer des applications Angular performantes et maintenables.

