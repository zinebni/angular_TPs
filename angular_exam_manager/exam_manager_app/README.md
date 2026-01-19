# ExamManager - Application Angular de Gestion d'Examens

Application complète de gestion d'examens universitaires développée en Angular 19 avec RxJS, architecture modulaire et 100% frontend.

## 🎯 Objectif

Application de gestion des examens universitaires permettant:
- La consultation des examens planifiés
- La gestion des salles et des surveillants
- L'administration complète des examens (CRUD)
- L'accès sécurisé selon les rôles (Enseignant / Administrateur)

## 🏗️ Architecture

### Structure Modulaire

```
src/app/
├── models/                     # Interfaces TypeScript
│   ├── exam.model.ts
│   ├── room.model.ts
│   ├── invigilator.model.ts
│   ├── user.model.ts
│   └── notification.model.ts
│
├── services/                   # Services (provided in: 'root')
│   ├── exam-data.service.ts   # Gestion des données d'examens
│   ├── auth.service.ts        # Authentification et gestion utilisateurs
│   └── notification.service.ts # Système de notifications
│
├── guards/                     # Guards de sécurisation
│   ├── auth.guard.ts          # Protection routes enseignant
│   ├── admin.guard.ts         # Protection routes admin + lazy loading
│   └── unsaved-changes.guard.ts # Protection contre perte de données
│
├── shared/                     # Module partagé
│   ├── components/
│   │   └── notification.component.ts
│   └── pipes/
│       └── exam-date.pipe.ts
│
├── components/                 # Composants publics
│   ├── home/
│   ├── exam-list/
│   ├── exam-details/
│   └── not-found/
│
├── modules/
│   ├── teacher/               # Module Enseignant
│   │   ├── teacher-dashboard.component.ts
│   │   ├── my-supervisions.component.ts
│   │   └── teacher.routes.ts
│   │
│   └── admin/                 # Module Admin (Lazy Loaded)
│       ├── admin-dashboard.component.ts
│       ├── manage-exams.component.ts
│       ├── assign-rooms.component.ts
│       ├── assign-invigilators.component.ts
│       └── admin.routes.ts
│
└── app.routes.ts              # Configuration routing principal
```

## 🔐 Sécurisation et Guards

### AuthGuard (CanActivate)
- **Protège**: Routes `/teacher` et ses enfants
- **Fonction**: Vérifie que l'utilisateur est connecté
- **Redirection**: `/home` si non authentifié

### AdminGuard (CanActivate + CanLoad)
- **Protège**: Routes `/admin` et le lazy loading du module
- **Fonction**: Vérifie que l'utilisateur a le rôle ADMIN
- **Redirection**: `/home` si non admin
- **Particularité**: CanLoad empêche le chargement du bundle si accès refusé

### UnsavedChangesGuard (CanDeactivate)
- **Protège**: `ManageExamsComponent`
- **Fonction**: Demande confirmation avant de quitter si modifications non sauvegardées

## 🔄 RxJS et Observables

### Services avec BehaviorSubject

#### ExamDataService
- **BehaviorSubjects**: `examsSubject`, `roomsSubject`, `invigilatorsSubject`
- **Méthodes**: Toutes retournent des Observables
- **Error Handling**: Utilise `catchError` pour simuler et gérer les erreurs

#### AuthService
- **BehaviorSubject**: `currentUserSubject` pour l'état utilisateur
- **Observables dérivés**: `isLoggedIn$`, `userRole$`

### Filtrage Réactif (ExamListComponent)

Utilisation de `combineLatest` pour filtrage dynamique en temps réel.

### Chaînage avec switchMap (ExamDetailsComponent)

Utilisé pour récupérer les détails d'examen depuis les paramètres de route.

## 🔄 Lifecycle Hooks

### ngOnInit
Utilisé dans tous les composants pour le chargement initial des données et l'initialisation des abonnements RxJS.

### ngOnDestroy
Implémenté dans TOUS les composants avec abonnements pour éviter les fuites mémoire avec le pattern `takeUntil(destroy$)`.

## 🚀 Lazy Loading

Le module Admin est chargé paresseusement pour optimiser les performances.

## 📋 Routes

### Routes Publiques
- `/home` - Page d'accueil
- `/exams` - Liste des examens
- `/exams/:id` - Détails d'un examen

### Routes Enseignant (Protégées par AuthGuard)
- `/teacher` - Tableau de bord enseignant
- `/teacher/my-supervisions` - Route enfant pour surveillances

### Routes Admin (Lazy Loaded + AdminGuard)
- `/admin` - Dashboard admin
- `/admin/manage-exams` - Gestion CRUD examens
- `/admin/assign-rooms` - Attribution des salles
- `/admin/assign-invigilators` - Attribution des surveillants

## 💾 Gestion des Données

Toutes les données sont stockées en mémoire dans les services (8 examens, 8 salles, 8 surveillants initiaux).

CRUD complet disponible dans ManageExamsComponent.

## 📦 Installation et Démarrage

```bash
# Installation des dépendances
npm install

# Démarrage du serveur de développement
ng serve

# Build de production
ng build --configuration production
```

L'application sera accessible sur `http://localhost:4200`

## 🧪 Test de l'Application

1. **Accueil**: Se connecter en tant qu'Enseignant ou Admin
2. **Consultation**: Naviguer vers les examens et tester le filtrage
3. **Zone Enseignant**: Voir le tableau de bord et les surveillances
4. **Zone Admin**: Gérer les examens, assigner salles et surveillants
5. **Guards**: Tester les redirections et protections

## 🛠️ Technologies

- Angular 19
- TypeScript (strict mode)
- RxJS 7+
- Angular Router avec lazy loading
- CSS natif

## 📝 Documentation Technique

Voir `documentation.txt` pour les détails techniques complets sur l'utilisation des lifecycle hooks, RxJS et guards.
