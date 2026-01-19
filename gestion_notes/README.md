# 📚 Application de Gestion des Notes - Angular

Une application Angular complète pour la gestion des notes des étudiants, développée comme projet de TP pour démontrer tous les concepts importants d'Angular.

---

## 📌 Liens Rapides

> 📚 **Toute la documentation:** Consultez [INDEX_DOCUMENTATION.md](INDEX_DOCUMENTATION.md) pour un index complet de tous les documents

| Document | Description |
|----------|-------------|
| 🚀 [**LISEZ-MOI D'ABORD**](LISEZ_MOI_DABORD.md) | **Commencez ici !** Guide de démarrage |
| ⚡ [QUICKSTART](QUICKSTART.md) | Installation et premiers pas |
| 🗺️ [GUIDE NAVIGATION](GUIDE_NAVIGATION.md) | Parcours personnalisé |
| 📚 [INDEX DOCUMENTATION](INDEX_DOCUMENTATION.md) | Index complet (24 documents) |
| ❓ [FAQ](FAQ.md) | Questions fréquentes |
| 🛠️ [COMMANDES](COMMANDES.md) | Toutes les commandes utiles |
| 🏗️ [ARCHITECTURE](ARCHITECTURE.md) | Architecture détaillée |
| 📂 [STRUCTURE](PROJECT_STRUCTURE.md) | Arborescence du projet |
| 📝 [CHANGELOG](CHANGELOG.md) | Historique des versions |
| 🤝 [CONTRIBUTING](CONTRIBUTING.md) | Guide de contribution |

---

## 🎯 Objectifs Pédagogiques

Cette application a été conçue pour couvrir **tous les concepts Angular essentiels** :

- ✅ **Architecture modulaire** (CoreModule, SharedModule, Feature Modules)
- ✅ **Routing avec Lazy Loading** et Guards
- ✅ **Authentification simulée** (login/logout, role-based access)
- ✅ **Services et State Management** avec RxJS
- ✅ **Reactive Forms** avec validation
- ✅ **Pipes personnalisés** pour le formatage
- ✅ **Directives personnalisées** pour le styling dynamique
- ✅ **Communication entre composants** (@Input, @Output, Services)
- ✅ **Angular Material** pour l'UI
- ✅ **LocalStorage** pour la persistance des données
- ✅ **Observables et RxJS** (BehaviorSubject, combineLatest, map, switchMap)

## 🚀 Démarrage Rapide

### Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Angular CLI (`npm install -g @angular/cli`)

### Installation

```bash
# Installer les dépendances
npm install

# Lancer l'application en mode développement
npm start

# L'application sera accessible sur http://localhost:4200
```

### Comptes de Démonstration

L'application est pré-configurée avec des comptes de test :

**Administrateur :**
- Username: `admin`
- Password: `admin123`
- Accès : Gestion complète (étudiants, modules, notes)

**Étudiant 1 :**
- Username: `student1`
- Password: `student123`
- Accès : Consultation de ses propres notes uniquement

**Étudiant 2 :**
- Username: `student2`
- Password: `student123`
- Accès : Consultation de ses propres notes uniquement

## 📁 Structure du Projet

```
src/app/
├── core/                          # Module Core (services globaux, guards)
│   ├── guards/
│   │   ├── auth.guard.ts         # Guard d'authentification
│   │   └── role.guard.ts         # Guard basé sur les rôles
│   ├── services/
│   │   ├── auth.service.ts       # Service d'authentification
│   │   ├── student.service.ts    # Service de gestion des étudiants
│   │   ├── module.service.ts     # Service de gestion des modules
│   │   ├── control.service.ts    # Service de gestion des contrôles
│   │   ├── storage.service.ts    # Service LocalStorage
│   │   └── data-init.service.ts  # Service d'initialisation des données
│   └── core.module.ts
│
├── shared/                        # Module Shared (composants, pipes, directives réutilisables)
│   ├── components/
│   │   ├── confirm-dialog/       # Dialogue de confirmation
│   │   └── loading-spinner/      # Spinner de chargement
│   ├── pipes/
│   │   ├── grade-color.pipe.ts   # Pipe pour colorer les notes
│   │   └── average.pipe.ts       # Pipe pour calculer les moyennes
│   ├── directives/
│   │   ├── highlight-best.directive.ts    # Directive pour surligner le meilleur
│   │   └── grade-highlight.directive.ts   # Directive pour colorer les notes
│   └── shared.module.ts
│
├── features/                      # Modules fonctionnels
│   ├── auth/
│   │   ├── login/                # Composant de connexion
│   │   └── unauthorized/         # Page d'accès refusé
│   ├── dashboard/                # Tableau de bord
│   ├── students/
│   │   ├── students-list/        # Liste des étudiants
│   │   ├── student-detail/       # Détails d'un étudiant
│   │   ├── student-form-dialog/  # Formulaire étudiant
│   │   └── my-grades/            # Vue étudiant (mes notes)
│
├── layout/
│   └── main-layout/              # Layout principal avec sidebar
│
├── models/                        # Interfaces et types
│   ├── user.model.ts
│   ├── student.model.ts
│   ├── module.model.ts
│   └── control.model.ts
│
├── app.routes.ts                 # Configuration du routing
├── app.component.ts              # Composant racine
└── app.config.ts                 # Configuration de l'application
```

## 🔐 Système d'Authentification

### Fonctionnement

L'application utilise un **système d'authentification frontend simulé** :

1. **AuthService** : Gère la connexion, déconnexion et la session utilisateur
2. **LocalStorage** : Stocke la session avec un token simulé et une date d'expiration
3. **Guards** : Protègent les routes selon l'authentification et le rôle

### Rôles et Permissions

#### Admin (`UserRole.ADMIN`)
- ✅ Voir tous les étudiants
- ✅ Ajouter/Modifier/Supprimer des étudiants
- ✅ Gérer les modules
- ✅ Gérer les contrôles/notes
- ✅ Voir les statistiques globales

#### Étudiant (`UserRole.STUDENT`)
- ✅ Voir uniquement ses propres notes
- ✅ Consulter sa moyenne générale
- ✅ Exporter son bulletin
- ❌ Pas d'accès aux autres étudiants
- ❌ Pas de modification possible

### Guards Implémentés

**AuthGuard** : Vérifie si l'utilisateur est connecté
```typescript
canActivate: [authGuard]
```

**RoleGuard** : Vérifie si l'utilisateur a le rôle requis
```typescript
canActivate: [roleGuard],
data: { roles: [UserRole.ADMIN] }
```

## 📊 Gestion des Données

### LocalStorage

Toutes les données sont stockées dans le LocalStorage du navigateur :

- `students` : Liste des étudiants
- `modules` : Liste des modules académiques
- `controls` : Liste des contrôles/notes
- `auth_session` : Session utilisateur courante
- `data_initialized` : Flag d'initialisation

### Services CRUD

Chaque entité dispose d'un service complet avec :
- `getAll()` : Récupérer tous les éléments
- `getById(id)` : Récupérer un élément par ID
- `create(data)` : Créer un nouvel élément
- `update(id, data)` : Mettre à jour un élément
- `delete(id)` : Supprimer un élément

### State Management avec RxJS

Les services utilisent des **BehaviorSubject** pour gérer l'état :

```typescript
private studentsSubject = new BehaviorSubject<Student[]>([]);
public students$ = this.studentsSubject.asObservable();
```

Les composants s'abonnent aux observables pour recevoir les mises à jour automatiquement.

## 🎨 Composants et Communication

### Communication Parent → Child (@Input)

```typescript
@Input() student: Student;
```

### Communication Child → Parent (@Output)

```typescript
@Output() studentDeleted = new EventEmitter<string>();
```

### Communication via Service Partagé

Les services avec BehaviorSubject permettent la communication entre composants non liés.

## 🔧 Pipes Personnalisés

### GradeColorPipe
Retourne une couleur selon la note :
- Rouge : < 10
- Orange : < 12
- Vert : >= 12

### AveragePipe
Calcule la moyenne pondérée d'un tableau de contrôles.

### GradeStatusPipe
Retourne le statut textuel d'une note (Très bien, Bien, etc.).

## 🎯 Directives Personnalisées

### HighlightBestDirective
Surligne en jaune le meilleur étudiant.

### GradeHighlightDirective
Applique automatiquement une couleur de fond selon la note.

## 📝 Formulaires Réactifs

Tous les formulaires utilisent **ReactiveFormsModule** avec validation :

```typescript
this.studentForm = this.fb.group({
  name: ['', [Validators.required, Validators.minLength(3)]],
  email: ['', [Validators.required, Validators.email]],
  registrationNumber: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]+$/)]]
});
```

## 🎓 Concepts Angular Avancés

### Lazy Loading

Toutes les routes utilisent le lazy loading pour optimiser les performances :

```typescript
{
  path: 'students',
  loadComponent: () => import('./features/students/students-list/students-list.component')
    .then(m => m.StudentsListComponent)
}
```

### Standalone Components

L'application utilise les **standalone components** (Angular 17+) pour une architecture moderne.

### RxJS Operators

- `map` : Transformation des données
- `switchMap` : Changement de flux observable
- `combineLatest` : Combinaison de plusieurs observables
- `tap` : Effets de bord
- `filter` : Filtrage des données

## 📚 Documentation Détaillée

Consultez les guides détaillés dans le dossier `docs/` :

- [Guide des Services](docs/SERVICES.md)
- [Guide du Routing](docs/ROUTING.md)
- [Guide de l'Authentification](docs/AUTHENTICATION.md)
- [Guide des Formulaires](docs/FORMS.md)
- [Guide RxJS](docs/RXJS.md)

## 🛠️ Commandes Utiles

```bash
# Développement
npm start                 # Lance le serveur de développement

# Build
npm run build            # Build de production

# Tests
npm test                 # Lance les tests unitaires

# Réinitialiser les données
# Ouvrir la console du navigateur et exécuter :
localStorage.clear()
# Puis rafraîchir la page
```

## 📖 Pour Aller Plus Loin

### Améliorations Possibles

1. **Backend réel** : Remplacer LocalStorage par une API REST
2. **Tests** : Ajouter des tests unitaires et e2e
3. **Internationalisation** : Support multilingue avec i18n
4. **PWA** : Transformer en Progressive Web App
5. **Charts** : Ajouter des graphiques avec Chart.js ou D3.js
6. **Export PDF** : Générer des bulletins en PDF

## 📄 Licence

Ce projet est un TP éducatif libre d'utilisation.

## 👨‍💻 Auteur

Projet de TP Angular - Gestion des Notes

