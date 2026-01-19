# 📝 Guide des Formulaires Angular

## Introduction

Angular propose deux approches pour gérer les formulaires :
1. **Template-Driven Forms** : Logique dans le template
2. **Reactive Forms** : Logique dans le composant (recommandé)

Cette application utilise exclusivement les **Reactive Forms**.

## Reactive Forms

### Pourquoi Reactive Forms ?

✅ **Plus de contrôle** : Logique dans le TypeScript
✅ **Testabilité** : Facile à tester unitairement
✅ **Validation complexe** : Validators personnalisés
✅ **Réactivité** : Écoute des changements avec RxJS
✅ **Type-safe** : Typage fort avec TypeScript

### Configuration

```typescript
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule]
})
export class MyComponent {}
```

## FormControl

Un **FormControl** représente un champ de formulaire.

```typescript
import { FormControl } from '@angular/forms';

export class MyComponent {
  nameControl = new FormControl('');
  
  ngOnInit(): void {
    // Lire la valeur
    console.log(this.nameControl.value);
    
    // Modifier la valeur
    this.nameControl.setValue('John');
    
    // Écouter les changements
    this.nameControl.valueChanges.subscribe(value => {
      console.log('New value:', value);
    });
  }
}
```

**Template :**
```html
<input [formControl]="nameControl">
<p>Valeur: {{ nameControl.value }}</p>
```

## FormGroup

Un **FormGroup** regroupe plusieurs FormControls.

```typescript
import { FormGroup, FormControl } from '@angular/forms';

export class MyComponent {
  studentForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    age: new FormControl(0)
  });
  
  onSubmit(): void {
    console.log(this.studentForm.value);
    // { name: 'John', email: 'john@example.com', age: 25 }
  }
}
```

**Template :**
```html
<form [formGroup]="studentForm" (ngSubmit)="onSubmit()">
  <input formControlName="name">
  <input formControlName="email">
  <input formControlName="age" type="number">
  <button type="submit">Envoyer</button>
</form>
```

## FormBuilder

Le **FormBuilder** simplifie la création de formulaires.

```typescript
import { FormBuilder, Validators } from '@angular/forms';

export class StudentFormComponent {
  studentForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    registrationNumber: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]+$/)]],
    birthDate: [''],
    address: this.fb.group({
      street: [''],
      city: [''],
      zipCode: ['']
    })
  });
  
  constructor(private fb: FormBuilder) {}
}
```

## Validation

### Validators Natifs

```typescript
import { Validators } from '@angular/forms';

this.form = this.fb.group({
  name: ['', [
    Validators.required,           // Obligatoire
    Validators.minLength(3),       // Longueur min
    Validators.maxLength(50)       // Longueur max
  ]],
  email: ['', [
    Validators.required,
    Validators.email               // Format email
  ]],
  age: ['', [
    Validators.required,
    Validators.min(18),            // Valeur min
    Validators.max(100)            // Valeur max
  ]],
  website: ['', [
    Validators.pattern(/^https?:\/\/.*/) // Regex
  ]]
});
```

### Afficher les Erreurs

```html
<mat-form-field>
  <mat-label>Nom</mat-label>
  <input matInput formControlName="name">
  <mat-error *ngIf="studentForm.get('name')?.hasError('required')">
    Le nom est obligatoire
  </mat-error>
  <mat-error *ngIf="studentForm.get('name')?.hasError('minlength')">
    Le nom doit contenir au moins 3 caractères
  </mat-error>
</mat-form-field>
```

### États de Validation

```typescript
const nameControl = this.studentForm.get('name');

// États
nameControl?.valid       // true si valide
nameControl?.invalid     // true si invalide
nameControl?.pending     // true si validation async en cours
nameControl?.disabled    // true si désactivé

// Statuts d'interaction
nameControl?.touched     // true si l'utilisateur a touché le champ
nameControl?.untouched   // true si jamais touché
nameControl?.dirty       // true si la valeur a changé
nameControl?.pristine    // true si la valeur n'a pas changé
```

### Validator Personnalisé

```typescript
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Validator synchrone
export function registrationNumberValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) return null;
    
    const isValid = /^[A-Z]{2}\d{6}$/.test(value);
    return isValid ? null : { invalidRegistrationNumber: true };
  };
}

// Utilisation
this.form = this.fb.group({
  registrationNumber: ['', [
    Validators.required,
    registrationNumberValidator()
  ]]
});
```

### Validator Asynchrone

```typescript
import { AsyncValidatorFn } from '@angular/forms';
import { map, debounceTime } from 'rxjs/operators';

export function uniqueEmailValidator(studentService: StudentService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) {
      return of(null);
    }
    
    return studentService.checkEmailExists(control.value).pipe(
      debounceTime(300),
      map(exists => exists ? { emailTaken: true } : null)
    );
  };
}

// Utilisation
this.form = this.fb.group({
  email: ['', 
    [Validators.required, Validators.email],
    [uniqueEmailValidator(this.studentService)]
  ]
});
```

## Gestion des Valeurs

### Lire les Valeurs

```typescript
// Valeur complète du formulaire
const formValue = this.studentForm.value;

// Valeur d'un champ spécifique
const name = this.studentForm.get('name')?.value;

// Valeur brute (inclut les champs disabled)
const rawValue = this.studentForm.getRawValue();
```

### Modifier les Valeurs

```typescript
// setValue : Tous les champs obligatoires
this.studentForm.setValue({
  name: 'John',
  email: 'john@example.com',
  age: 25
});

// patchValue : Champs partiels
this.studentForm.patchValue({
  name: 'John'
});

// Modifier un champ spécifique
this.studentForm.get('name')?.setValue('John');
```

### Réinitialiser

```typescript
// Réinitialiser tout le formulaire
this.studentForm.reset();

// Réinitialiser avec des valeurs par défaut
this.studentForm.reset({
  name: '',
  email: '',
  age: 18
});

// Réinitialiser un champ
this.studentForm.get('name')?.reset();
```

## FormArray

Un **FormArray** gère un tableau de FormControls.

```typescript
import { FormArray } from '@angular/forms';

export class StudentFormComponent {
  studentForm = this.fb.group({
    name: [''],
    modules: this.fb.array([])
  });
  
  get modules(): FormArray {
    return this.studentForm.get('modules') as FormArray;
  }
  
  addModule(): void {
    const moduleForm = this.fb.group({
      name: ['', Validators.required],
      coefficient: [1, Validators.min(1)]
    });
    this.modules.push(moduleForm);
  }
  
  removeModule(index: number): void {
    this.modules.removeAt(index);
  }
}
```

**Template :**
```html
<div formArrayName="modules">
  <div *ngFor="let module of modules.controls; let i = index" [formGroupName]="i">
    <input formControlName="name" placeholder="Nom du module">
    <input formControlName="coefficient" type="number">
    <button (click)="removeModule(i)">Supprimer</button>
  </div>
</div>
<button (click)="addModule()">Ajouter un module</button>
```

## Écouter les Changements

### valueChanges

```typescript
ngOnInit(): void {
  // Écouter tout le formulaire
  this.studentForm.valueChanges.subscribe(value => {
    console.log('Form changed:', value);
  });
  
  // Écouter un champ spécifique
  this.studentForm.get('name')?.valueChanges.subscribe(name => {
    console.log('Name changed:', name);
  });
  
  // Avec debounce
  this.studentForm.get('search')?.valueChanges.pipe(
    debounceTime(300),
    distinctUntilChanged()
  ).subscribe(search => {
    this.performSearch(search);
  });
}
```

### statusChanges

```typescript
this.studentForm.statusChanges.subscribe(status => {
  console.log('Status:', status); // VALID, INVALID, PENDING, DISABLED
});
```

## Désactiver/Activer

```typescript
// Désactiver un champ
this.studentForm.get('name')?.disable();

// Activer un champ
this.studentForm.get('name')?.enable();

// Désactiver tout le formulaire
this.studentForm.disable();

// Activer tout le formulaire
this.studentForm.enable();
```

## Exemple Complet

```typescript
@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, SharedModule]
})
export class StudentFormComponent implements OnInit {
  studentForm!: FormGroup;
  isEditMode = false;
  
  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  
  ngOnInit(): void {
    this.initForm();
    this.loadStudent();
  }
  
  private initForm(): void {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      registrationNumber: ['', [
        Validators.required,
        Validators.pattern(/^[A-Z0-9]+$/)
      ]],
      birthDate: [''],
      address: this.fb.group({
        street: [''],
        city: [''],
        zipCode: ['', Validators.pattern(/^\d{5}$/)]
      })
    });
  }
  
  private loadStudent(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.studentService.getById(id).subscribe(student => {
        if (student) {
          this.studentForm.patchValue(student);
        }
      });
    }
  }
  
  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }
    
    const formData = this.studentForm.value;
    
    if (this.isEditMode) {
      const id = this.route.snapshot.params['id'];
      this.studentService.update(id, formData).subscribe(() => {
        this.router.navigate(['/students']);
      });
    } else {
      this.studentService.create(formData).subscribe(() => {
        this.router.navigate(['/students']);
      });
    }
  }
  
  getErrorMessage(fieldName: string): string {
    const field = this.studentForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Ce champ est obligatoire';
    }
    if (field?.hasError('email')) {
      return 'Email invalide';
    }
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Minimum ${minLength} caractères`;
    }
    return '';
  }
}
```

## Bonnes Pratiques

### ✅ À Faire

1. **Utiliser FormBuilder** pour créer les formulaires
2. **Valider côté client ET serveur**
3. **Typer les formulaires** avec des interfaces
4. **Utiliser markAllAsTouched()** avant la soumission
5. **Désabonner** des valueChanges si nécessaire
6. **Afficher des messages d'erreur clairs**

### ❌ À Éviter

1. Ne pas oublier de valider avant soumission
2. Ne pas manipuler directement les valeurs du formulaire
3. Ne pas oublier de gérer les erreurs async
4. Ne pas créer de formulaires trop complexes

## Conclusion

Les Reactive Forms offrent :
- Contrôle total sur la validation
- Réactivité avec RxJS
- Testabilité excellente
- Type-safety avec TypeScript

Maîtriser les formulaires réactifs est essentiel pour créer des applications Angular professionnelles avec une excellente UX.

