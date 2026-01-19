# 🔄 Guide RxJS dans Angular

## Introduction

**RxJS** (Reactive Extensions for JavaScript) est une bibliothèque pour la programmation réactive utilisant des Observables. C'est le cœur de la gestion asynchrone dans Angular.

## Concepts Fondamentaux

### Observable

Un **Observable** est un flux de données dans le temps.

```typescript
import { Observable } from 'rxjs';

const observable = new Observable(subscriber => {
  subscriber.next(1);
  subscriber.next(2);
  subscriber.next(3);
  subscriber.complete();
});
```

### Observer

Un **Observer** consomme les données d'un Observable.

```typescript
observable.subscribe({
  next: (value) => console.log('Valeur:', value),
  error: (err) => console.error('Erreur:', err),
  complete: () => console.log('Terminé')
});
```

### Subscription

Une **Subscription** représente l'exécution d'un Observable.

```typescript
const subscription = observable.subscribe(value => console.log(value));

// Désabonnement
subscription.unsubscribe();
```

## Types d'Observables

### 1. Observable Simple

```typescript
import { of } from 'rxjs';

const numbers$ = of(1, 2, 3, 4, 5);
numbers$.subscribe(n => console.log(n));
// Output: 1, 2, 3, 4, 5
```

### 2. Subject

Un **Subject** est à la fois Observable et Observer.

```typescript
import { Subject } from 'rxjs';

const subject = new Subject<number>();

// Abonnement
subject.subscribe(value => console.log('Observer A:', value));
subject.subscribe(value => console.log('Observer B:', value));

// Émission
subject.next(1); // A: 1, B: 1
subject.next(2); // A: 2, B: 2
```

### 3. BehaviorSubject

Un **BehaviorSubject** garde la dernière valeur émise.

```typescript
import { BehaviorSubject } from 'rxjs';

const subject = new BehaviorSubject<number>(0); // Valeur initiale

subject.subscribe(value => console.log('Observer A:', value)); // 0

subject.next(1); // A: 1
subject.next(2); // A: 2

subject.subscribe(value => console.log('Observer B:', value)); // 2 (dernière valeur)
```

**Utilisation dans l'application :**

```typescript
@Injectable({ providedIn: 'root' })
export class StudentService {
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  public students$ = this.studentsSubject.asObservable();
  
  addStudent(student: Student): void {
    const current = this.studentsSubject.value;
    this.studentsSubject.next([...current, student]);
  }
}
```

### 4. ReplaySubject

Un **ReplaySubject** rejoue les N dernières valeurs aux nouveaux abonnés.

```typescript
import { ReplaySubject } from 'rxjs';

const subject = new ReplaySubject<number>(2); // Garde 2 valeurs

subject.next(1);
subject.next(2);
subject.next(3);

subject.subscribe(value => console.log(value)); // 2, 3
```

## Operators RxJS

Les **operators** transforment, filtrent ou combinent des Observables.

### Operators de Création

#### of
```typescript
import { of } from 'rxjs';

of(1, 2, 3).subscribe(console.log); // 1, 2, 3
```

#### from
```typescript
import { from } from 'rxjs';

from([1, 2, 3]).subscribe(console.log); // 1, 2, 3
from(Promise.resolve('Hello')).subscribe(console.log); // Hello
```

#### interval
```typescript
import { interval } from 'rxjs';

interval(1000).subscribe(n => console.log(n)); // 0, 1, 2, 3...
```

### Operators de Transformation

#### map
Transforme chaque valeur.

```typescript
import { of } from 'rxjs';
import { map } from 'rxjs/operators';

of(1, 2, 3).pipe(
  map(n => n * 2)
).subscribe(console.log); // 2, 4, 6
```

**Dans l'application :**
```typescript
getById(id: string): Observable<Student | undefined> {
  return this.students$.pipe(
    map(students => students.find(s => s.id === id))
  );
}
```

#### switchMap
Change de flux Observable (annule le précédent).

```typescript
import { fromEvent } from 'rxjs';
import { switchMap } from 'rxjs/operators';

fromEvent(input, 'input').pipe(
  switchMap(event => this.searchService.search(event.target.value))
).subscribe(results => console.log(results));
```

**Dans l'application :**
```typescript
this.route.params.pipe(
  switchMap(params => this.studentService.getById(params['id']))
).subscribe(student => {
  this.student = student;
});
```

#### mergeMap (flatMap)
Fusionne plusieurs Observables.

```typescript
import { of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

of(1, 2, 3).pipe(
  mergeMap(n => of(n * 2))
).subscribe(console.log); // 2, 4, 6
```

### Operators de Filtrage

#### filter
Filtre les valeurs.

```typescript
import { of } from 'rxjs';
import { filter } from 'rxjs/operators';

of(1, 2, 3, 4, 5).pipe(
  filter(n => n % 2 === 0)
).subscribe(console.log); // 2, 4
```

#### take
Prend les N premières valeurs.

```typescript
import { interval } from 'rxjs';
import { take } from 'rxjs/operators';

interval(1000).pipe(
  take(3)
).subscribe(console.log); // 0, 1, 2
```

#### debounceTime
Attend un délai avant d'émettre.

```typescript
import { fromEvent } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

fromEvent(input, 'input').pipe(
  debounceTime(300)
).subscribe(event => console.log(event));
```

### Operators de Combinaison

#### combineLatest
Combine les dernières valeurs de plusieurs Observables.

```typescript
import { combineLatest } from 'rxjs';

combineLatest([
  this.studentService.getAll(),
  this.moduleService.getAll()
]).pipe(
  map(([students, modules]) => {
    return { students, modules };
  })
).subscribe(data => console.log(data));
```

**Dans l'application :**
```typescript
adminStats$ = combineLatest([
  this.studentService.getAll(),
  this.moduleService.getAll(),
  this.controlService.getAll()
]).pipe(
  map(([students, modules, controls]) => ({
    totalStudents: students.length,
    totalModules: modules.length,
    totalControls: controls.length
  }))
);
```

#### forkJoin
Attend que tous les Observables se terminent.

```typescript
import { forkJoin } from 'rxjs';

forkJoin({
  students: this.studentService.getAll(),
  modules: this.moduleService.getAll()
}).subscribe(({ students, modules }) => {
  console.log(students, modules);
});
```

### Operators Utilitaires

#### tap
Effectue des effets de bord sans modifier le flux.

```typescript
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';

of(1, 2, 3).pipe(
  tap(n => console.log('Avant:', n)),
  map(n => n * 2),
  tap(n => console.log('Après:', n))
).subscribe();
```

#### catchError
Gère les erreurs.

```typescript
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';

this.http.get('/api/students').pipe(
  catchError(error => {
    console.error('Erreur:', error);
    return of([]); // Valeur par défaut
  })
).subscribe(students => console.log(students));
```

## Patterns Courants

### 1. Unsubscribe Pattern

#### Méthode 1 : Unsubscribe manuel
```typescript
export class MyComponent implements OnDestroy {
  private subscription!: Subscription;
  
  ngOnInit(): void {
    this.subscription = this.service.getData().subscribe();
  }
  
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
```

#### Méthode 2 : takeUntil
```typescript
export class MyComponent implements OnDestroy {
  private destroy$ = new Subject<void>();
  
  ngOnInit(): void {
    this.service.getData().pipe(
      takeUntil(this.destroy$)
    ).subscribe();
  }
  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

#### Méthode 3 : Async Pipe (Recommandé)
```typescript
export class MyComponent {
  data$ = this.service.getData();
}
```

```html
<div *ngFor="let item of data$ | async">
  {{ item }}
</div>
```

### 2. Loading State Pattern

```typescript
export class MyComponent {
  isLoading$ = new BehaviorSubject<boolean>(false);
  data$!: Observable<any>;
  
  loadData(): void {
    this.isLoading$.next(true);
    this.data$ = this.service.getData().pipe(
      tap(() => this.isLoading$.next(false)),
      catchError(error => {
        this.isLoading$.next(false);
        return of([]);
      })
    );
  }
}
```

### 3. Search Pattern

```typescript
export class SearchComponent implements OnInit {
  searchControl = new FormControl('');
  results$!: Observable<any[]>;
  
  ngOnInit(): void {
    this.results$ = this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => this.searchService.search(query))
    );
  }
}
```

## Bonnes Pratiques

### ✅ À Faire

1. **Utiliser async pipe** autant que possible
2. **Toujours unsubscribe** (sauf HttpClient et Router)
3. **Utiliser switchMap** pour les requêtes HTTP successives
4. **Typer les Observables** : `Observable<Student[]>`
5. **Gérer les erreurs** avec catchError
6. **Utiliser BehaviorSubject** pour l'état

### ❌ À Éviter

1. Ne pas subscribe dans subscribe (nested subscriptions)
2. Ne pas oublier de unsubscribe
3. Ne pas utiliser Subject quand BehaviorSubject est plus approprié
4. Ne pas modifier l'état directement dans tap

## Debugging RxJS

### tap pour logger

```typescript
this.students$.pipe(
  tap(students => console.log('Students:', students)),
  map(students => students.filter(s => s.active)),
  tap(filtered => console.log('Filtered:', filtered))
).subscribe();
```

### RxJS DevTools

Installer l'extension Chrome "RxJS DevTools" pour visualiser les flux.

## Conclusion

RxJS est puissant mais peut être complexe. Les concepts clés à maîtriser :

- **Observables** : Flux de données asynchrones
- **Subjects** : Multicast d'événements
- **Operators** : Transformation et combinaison
- **Unsubscribe** : Gestion de la mémoire

Avec la pratique, RxJS devient un outil indispensable pour gérer l'asynchrone dans Angular.

