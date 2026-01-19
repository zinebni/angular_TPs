# 🚀 Guide de Démarrage Rapide

## Installation et Lancement

### 1. Installer les Dépendances

```bash
npm install
```

Cette commande installe toutes les dépendances nécessaires :
- Angular 17
- Angular Material
- RxJS
- TypeScript
- Et toutes les autres dépendances listées dans `package.json`

### 2. Lancer l'Application

```bash
npm start
```

Ou :

```bash
ng serve
```

L'application sera accessible sur : **http://localhost:4200**

### 3. Se Connecter

L'application s'ouvre sur la page de login. Utilisez l'un des comptes suivants :

#### Compte Administrateur
- **Username:** `admin`
- **Password:** `admin123`
- **Accès:** Gestion complète de tous les étudiants, modules et notes

#### Compte Étudiant 1
- **Username:** `student1`
- **Password:** `student123`
- **Accès:** Consultation de ses propres notes uniquement

#### Compte Étudiant 2
- **Username:** `student2`
- **Password:** `student123`
- **Accès:** Consultation de ses propres notes uniquement

💡 **Astuce:** Sur la page de login, cliquez sur les boutons "Admin" ou "Étudiant" pour remplir automatiquement les identifiants !

## Fonctionnalités par Rôle

### 👨‍💼 Administrateur

Après connexion en tant qu'admin, vous pouvez :

1. **Dashboard**
   - Voir les statistiques globales (nombre d'étudiants, modules, contrôles)
   - Consulter la moyenne générale de tous les étudiants
   - Accès rapide aux différentes sections

2. **Gestion des Étudiants** (`/students`)
   - Voir la liste de tous les étudiants
   - Ajouter un nouvel étudiant
   - Modifier les informations d'un étudiant
   - Supprimer un étudiant
   - Voir le bulletin détaillé d'un étudiant

3. **Détails d'un Étudiant** (`/students/:id`)
   - Voir toutes les notes de l'étudiant
   - Consulter la moyenne par module
   - Voir la moyenne générale
   - Exporter le bulletin en JSON

### 👨‍🎓 Étudiant

Après connexion en tant qu'étudiant, vous pouvez :

1. **Dashboard**
   - Voir vos statistiques personnelles
   - Consulter votre moyenne générale
   - Voir le nombre de modules validés/échoués

2. **Mes Notes** (`/my-grades`)
   - Consulter toutes vos notes
   - Voir vos moyennes par module
   - Voir votre moyenne générale
   - Exporter votre bulletin en JSON

## Structure de l'Application

```
📁 src/app/
├── 📁 core/                    # Services globaux et guards
│   ├── 📁 guards/             # AuthGuard, RoleGuard
│   └── 📁 services/           # AuthService, StudentService, etc.
│
├── 📁 shared/                  # Composants, pipes, directives réutilisables
│   ├── 📁 components/         # ConfirmDialog, LoadingSpinner
│   ├── 📁 pipes/              # GradeColorPipe, AveragePipe
│   └── 📁 directives/         # HighlightBestDirective
│
├── 📁 features/                # Modules fonctionnels
│   ├── 📁 auth/               # Login, Unauthorized
│   ├── 📁 dashboard/          # Tableau de bord
│   └── 📁 students/           # Gestion des étudiants
│
├── 📁 layout/                  # Layout principal
│   └── 📁 main-layout/        # Sidebar, Toolbar
│
└── 📁 models/                  # Interfaces TypeScript
    ├── user.model.ts
    ├── student.model.ts
    ├── module.model.ts
    └── control.model.ts
```

## Données de Démonstration

Au premier lancement, l'application initialise automatiquement des données de démonstration :

### Étudiants
- **Alice Martin** (alice.martin@example.com)
- **Bob Dupont** (bob.dupont@example.com)
- **Charlie Bernard** (charlie.bernard@example.com)

### Modules
- **Mathématiques** (Semestre 1, Coefficient 3)
- **Physique** (Semestre 1, Coefficient 2)
- **Informatique** (Semestre 2, Coefficient 4)
- **Anglais** (Semestre 2, Coefficient 1)

### Contrôles
Chaque module contient plusieurs contrôles avec des notes variées.

## Réinitialiser les Données

Pour réinitialiser toutes les données et revenir à l'état initial :

1. Ouvrir la console du navigateur (F12)
2. Exécuter la commande :
   ```javascript
   localStorage.clear()
   ```
3. Rafraîchir la page (F5)

Les données de démonstration seront automatiquement recréées.

## Commandes Utiles

```bash
# Lancer en mode développement
npm start

# Build de production
npm run build

# Lancer les tests
npm test

# Lancer le linter
npm run lint
```

## Technologies Utilisées

- **Angular 17** - Framework frontend
- **TypeScript** - Langage de programmation
- **Angular Material** - Composants UI
- **RxJS** - Programmation réactive
- **SCSS** - Styles CSS avancés
- **LocalStorage** - Persistance des données

## Concepts Angular Démontrés

Cette application couvre tous les concepts Angular importants :

✅ **Modules** (CoreModule, SharedModule)
✅ **Composants** (Standalone components)
✅ **Services** (Injection de dépendances)
✅ **Routing** (Lazy loading, Guards)
✅ **Forms** (Reactive Forms avec validation)
✅ **RxJS** (Observables, BehaviorSubject, Operators)
✅ **Pipes** (Personnalisés et natifs)
✅ **Directives** (Personnalisées)
✅ **Guards** (AuthGuard, RoleGuard)
✅ **Material Design** (UI/UX professionnelle)

## Documentation Complète

Pour en savoir plus sur chaque concept, consultez les guides détaillés :

- 📖 [README.md](README.md) - Vue d'ensemble complète
- 🔐 [AUTHENTICATION.md](docs/AUTHENTICATION.md) - Système d'authentification
- 🔧 [SERVICES.md](docs/SERVICES.md) - Services et state management
- 🧩 [COMPONENTS.md](docs/COMPONENTS.md) - Composants et communication
- 🔄 [RXJS.md](docs/RXJS.md) - RxJS et programmation réactive
- 🗺️ [ROUTING.md](docs/ROUTING.md) - Routing et navigation
- 📝 [FORMS.md](docs/FORMS.md) - Formulaires réactifs

## Support et Questions

Cette application est un projet de TP éducatif. Pour toute question :

1. Consultez la documentation dans le dossier `docs/`
2. Examinez le code source commenté
3. Testez les différentes fonctionnalités

## Prochaines Étapes

Pour aller plus loin avec cette application :

1. **Ajouter un backend réel** (Node.js, NestJS, Spring Boot)
2. **Implémenter des tests** (Jasmine, Karma, Cypress)
3. **Ajouter des graphiques** (Chart.js, D3.js)
4. **Internationalisation** (i18n)
5. **PWA** (Progressive Web App)
6. **Export PDF** (jsPDF)

Bon apprentissage ! 🎓

