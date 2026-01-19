# 🏗️ Architecture de l'Application

## Vue d'Ensemble

Cette application suit une **architecture modulaire** basée sur les best practices Angular.

## Diagramme de l'Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        NAVIGATEUR                                │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    LocalStorage                             │ │
│  │  • students        • modules                                │ │
│  │  • controls        • auth_session                           │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              ↕                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                  APPLICATION ANGULAR                        │ │
│  │                                                              │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │              APP COMPONENT (Root)                     │  │ │
│  │  │              <router-outlet>                          │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  │                              │                               │ │
│  │              ┌───────────────┴───────────────┐              │ │
│  │              │                                 │              │ │
│  │         ┌────▼────┐                     ┌─────▼─────┐       │ │
│  │         │  Login  │                     │   Main    │       │ │
│  │         │  Page   │                     │  Layout   │       │ │
│  │         └─────────┘                     └─────┬─────┘       │ │
│  │                                               │              │ │
│  │                          ┌────────────────────┼────────┐    │ │
│  │                          │                    │         │    │ │
│  │                    ┌─────▼─────┐      ┌──────▼──┐  ┌──▼──┐ │ │
│  │                    │ Dashboard │      │Students │  │ My  │ │ │
│  │                    │           │      │  List   │  │Grade│ │ │
│  │                    └───────────┘      └─────────┘  └─────┘ │ │
│  │                                                              │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │                  CORE MODULE                          │  │ │
│  │  │                                                        │  │ │
│  │  │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │  │ │
│  │  │  │   Guards     │  │   Services   │  │  Models    │ │  │ │
│  │  │  │              │  │              │  │            │ │  │ │
│  │  │  │ • AuthGuard  │  │ • AuthSvc    │  │ • User     │ │  │ │
│  │  │  │ • RoleGuard  │  │ • StudentSvc │  │ • Student  │ │  │ │
│  │  │  │              │  │ • ModuleSvc  │  │ • Module   │ │  │ │
│  │  │  │              │  │ • ControlSvc │  │ • Control  │ │  │ │
│  │  │  │              │  │ • StorageSvc │  │            │ │  │ │
│  │  │  └──────────────┘  └──────────────┘  └────────────┘ │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  │                                                              │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │                 SHARED MODULE                         │  │ │
│  │  │                                                        │  │ │
│  │  │  ┌────────────┐  ┌────────────┐  ┌──────────────┐   │  │ │
│  │  │  │Components  │  │   Pipes    │  │  Directives  │   │  │ │
│  │  │  │            │  │            │  │              │   │  │ │
│  │  │  │ • Confirm  │  │ • GradeClr │  │ • Highlight  │   │  │ │
│  │  │  │ • Spinner  │  │ • Average  │  │ • GradeHL    │   │  │ │
│  │  │  └────────────┘  └────────────┘  └──────────────┘   │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  └──────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────┘
```

## Flux de Données

```
┌──────────────┐
│   User       │
│   Action     │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Component   │ ◄──── Subscribe to Observable
└──────┬───────┘
       │
       │ Call method
       ▼
┌──────────────┐
│   Service    │ ◄──── BehaviorSubject
└──────┬───────┘
       │
       │ Read/Write
       ▼
┌──────────────┐
│LocalStorage  │
└──────────────┘
```

## Modules

### 1. CoreModule
**Rôle:** Services singleton et fonctionnalités globales

**Contenu:**
- Services métier (AuthService, StudentService, etc.)
- Guards de protection
- Interceptors (si nécessaire)

**Principe:** Importé **une seule fois** dans AppModule

### 2. SharedModule
**Rôle:** Composants, pipes et directives réutilisables

**Contenu:**
- Composants UI génériques
- Pipes de transformation
- Directives de manipulation DOM
- Modules Material réexportés

**Principe:** Importé dans **chaque module** qui en a besoin

### 3. Feature Modules
**Rôle:** Modules fonctionnels par domaine

**Modules:**
- **AuthModule:** Authentification
- **DashboardModule:** Tableau de bord
- **StudentsModule:** Gestion étudiants

**Principe:** Lazy-loaded pour optimiser les performances

## Flux d'Authentification

```
┌─────────────┐
│   Login     │
│   Page      │
└──────┬──────┘
       │
       │ Submit credentials
       ▼
┌─────────────┐
│ AuthService │
└──────┬──────┘
       │
       │ Validate & Create Session
       ▼
┌─────────────┐
│LocalStorage │
│ auth_session│
└──────┬──────┘
       │
       │ Session stored
       ▼
┌─────────────┐
│  Redirect   │
│  Dashboard  │
└─────────────┘
```

## Protection des Routes

```
User navigates to /students
       │
       ▼
┌─────────────┐
│ AuthGuard   │ ──── Is authenticated? ──── No ──► Redirect to /login
└──────┬──────┘
       │ Yes
       ▼
┌─────────────┐
│ RoleGuard   │ ──── Has role ADMIN? ──── No ──► Redirect to /unauthorized
└──────┬──────┘
       │ Yes
       ▼
┌─────────────┐
│  Students   │
│   Page      │
└─────────────┘
```

## State Management avec RxJS

```
┌──────────────────────────────────────┐
│         StudentService               │
│                                      │
│  private studentsSubject =           │
│    new BehaviorSubject<Student[]>([])│
│                                      │
│  public students$ =                  │
│    studentsSubject.asObservable()    │
└──────────────┬───────────────────────┘
               │
               │ Emit new value
               ▼
┌──────────────────────────────────────┐
│      All Subscribed Components       │
│                                      │
│  Component A  │  Component B  │  ... │
│  (auto update)│  (auto update)│      │
└──────────────────────────────────────┘
```

## Communication entre Composants

### 1. Parent → Child (@Input)
```
┌─────────────┐
│   Parent    │
│             │
│ [student]   │
└──────┬──────┘
       │ @Input
       ▼
┌─────────────┐
│   Child     │
│ @Input()    │
│ student     │
└─────────────┘
```

### 2. Child → Parent (@Output)
```
┌─────────────┐
│   Child     │
│ @Output()   │
│ deleted     │
└──────┬──────┘
       │ EventEmitter
       ▼
┌─────────────┐
│   Parent    │
│ (deleted)   │
│ handler()   │
└─────────────┘
```

### 3. Via Service Partagé
```
┌─────────────┐         ┌─────────────┐
│Component A  │         │Component B  │
│             │         │             │
│ create()    │         │ subscribe() │
└──────┬──────┘         └──────▲──────┘
       │                       │
       │                       │
       └───────►┌──────────────┴──┐
                │   Service       │
                │ BehaviorSubject │
                └─────────────────┘
```

## Cycle de Vie d'un Composant

```
Constructor
    │
    ▼
ngOnChanges (si @Input change)
    │
    ▼
ngOnInit (initialisation)
    │
    ▼
ngDoCheck (détection changements)
    │
    ▼
ngAfterContentInit
    │
    ▼
ngAfterContentChecked
    │
    ▼
ngAfterViewInit
    │
    ▼
ngAfterViewChecked
    │
    ▼
ngOnDestroy (nettoyage)
```

## Bonnes Pratiques Implémentées

### ✅ Architecture
- Séparation Core/Shared/Features
- Standalone components
- Lazy loading
- Path aliases

### ✅ Services
- Singleton avec providedIn: 'root'
- BehaviorSubject pour l'état
- Observables exposés
- Type-safety

### ✅ Composants
- Responsabilité unique
- Communication claire
- Lifecycle hooks appropriés
- Async pipe

### ✅ Sécurité
- Guards sur toutes les routes
- Role-based access control
- Session avec expiration
- Validation des formulaires

## Conclusion

Cette architecture offre :
- 🏗️ **Scalabilité** : Facile d'ajouter de nouvelles fonctionnalités
- 🔧 **Maintenabilité** : Code organisé et clair
- 🚀 **Performance** : Lazy loading et optimisations
- 🔒 **Sécurité** : Guards et validation
- 📚 **Lisibilité** : Structure claire et documentée

