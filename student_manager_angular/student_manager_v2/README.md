# 🎓 Student Manager V2 - Application de Gestion des Étudiants

## 📋 Description du Projet

**Student Manager V2** est la **version 2** d'une application Angular de gestion des étudiants. Cette version marque une évolution majeure dans l'architecture de l'application en introduisant un **service centralisé** pour la gestion de l'état.

### 🔄 Évolution entre les Versions

#### Version 1 (Précédente)
- ❌ **Communication uniquement Parent-Enfant**
- ❌ Utilisation exclusive de `@Input()` et `@Output()`
- ❌ Logique métier dispersée dans les composants
- ❌ Gestion d'état décentralisée
- ❌ Duplication de code

#### Version 2 (Actuelle) ✨
- ✅ **Service centralisé** : `StudentService`
- ✅ Architecture moderne avec **Signals** (Angular 17+)
- ✅ Gestion d'état réactive et centralisée
- ✅ Séparation des responsabilités (SOC)
- ✅ Code réutilisable et maintenable
- ✅ Statistiques en temps réel avec **Computed Signals**

---

## 🏗️ Architecture

### Structure du Projet

```
src/
├── app/
│   ├── app.config.ts           # Configuration de l'application
│   ├── app.routes.ts           # Routing
│   ├── app.ts                  # Composant principal
│   ├── search-bar/             # Barre de recherche
│   ├── stats/                  # Affichage des statistiques
│   ├── student-card/           # Carte d'un étudiant
│   ├── student-detail/         # Détails d'un étudiant
│   ├── student-form/           # Formulaire d'ajout/modification
│   ├── student-list/           # Liste des étudiants
│   └── student-manager/        # Composant gestionnaire principal
└── services/
    └── student.service.ts      # 🌟 SERVICE CENTRALISÉ
```

### 🎯 Composants Principaux

| Composant | Rôle |
|-----------|------|
| **student-manager** | Orchestrateur principal de l'application |
| **student-list** | Affichage de la liste des étudiants |
| **student-card** | Carte individuelle d'un étudiant |
| **student-form** | Formulaire d'ajout/modification |
| **student-detail** | Vue détaillée d'un étudiant |
| **stats** | Statistiques en temps réel |
| **search-bar** | Recherche et filtres |

---

## ⚡ Le Service StudentService

### Caractéristiques Principales

```typescript
@Injectable({ providedIn: 'root' })
export class StudentService {
  // État privé avec Signals
  private studentsSignal = signal<Student[]>([...]);
  
  // Accès en lecture seule
  readonly students = this.studentsSignal.asReadonly();
  
  // Statistiques calculées automatiquement
  readonly totalStudents = computed(() => this.studentsSignal().length);
  readonly promo3ACount = computed(() => ...);
  readonly promo4ACount = computed(() => ...);
  
  // Méthodes CRUD
  addStudent(student: Omit<Student, 'id'>): Student { ... }
  updateStudent(id: number, updates: Partial<Omit<Student, 'id'>>): boolean { ... }
  deleteStudent(id: number): boolean { ... }
  getStudentById(id: number): Student | undefined { ... }
}
```

### 🔑 Avantages du Service

1. **Centralisation** : Une seule source de vérité pour les données
2. **Réactivité** : Mise à jour automatique de tous les composants
3. **Performance** : Computed Signals optimisés (pas de recalcul inutile)
4. **Singleton** : `providedIn: 'root'` - une seule instance pour toute l'app
5. **Typage Fort** : Interface `Student` pour la sécurité des types
6. **Encapsulation** : État privé, accès contrôlé

---

## 🚀 Installation et Démarrage

### Prérequis

- Node.js (v18+)
- npm (v9+)
- Angular CLI (v20+)

### Installation

```bash
# Cloner le projet
git clone <repository-url>

# Installer les dépendances
npm install
```

### Lancement du Serveur de Développement

```bash
ng serve
```

Ouvrir le navigateur à l'adresse : **http://localhost:4200/**

---

## 🎨 Fonctionnalités

### ✨ Gestion des Étudiants (CRUD)

- ➕ **Ajouter** un étudiant
- ✏️ **Modifier** les informations d'un étudiant
- 🗑️ **Supprimer** un étudiant
- 👁️ **Consulter** les détails d'un étudiant

### 📊 Statistiques en Temps Réel

- **Total** des étudiants
- **Nombre** d'étudiants en Promo 3A
- **Nombre** d'étudiants en Promo 4A
- Mise à jour automatique via **Computed Signals**

### 🔍 Recherche et Filtres

- Recherche par nom
- Filtrage par promotion (3A/4A)
- Mise à jour instantanée des résultats

---

## 🧪 Tests

### Tests Unitaires

```bash
ng test
```

### Build de Production

```bash
ng build
```

Les fichiers compilés seront stockés dans le répertoire `dist/`.

---

## 📚 Concepts Clés Utilisés

### 1. **Signals (Angular 17+)**
- `signal()` : Création d'une valeur réactive
- `computed()` : Valeur dérivée qui se recalcule automatiquement
- `.asReadonly()` : Protection contre les modifications externes

### 2. **Services Injectable**
- `@Injectable({ providedIn: 'root' })` : Service singleton
- Séparation de la logique métier des composants
- Partage d'état entre plusieurs composants

### 3. **TypeScript Avancé**
- `Omit<Type, Keys>` : Exclure des propriétés d'un type
- `Partial<Type>` : Rendre toutes les propriétés optionnelles
- Interfaces pour le typage fort

### 4. **Opérateurs JavaScript**
- Spread operator (`...`) : Copie d'objets/tableaux
- Array methods : `filter()`, `find()`, `findIndex()`, `map()`

---

## 🎓 Objectifs Pédagogiques

Ce TP permet de comprendre :

1. **Migration d'architecture** : Passage de la communication parent-enfant à l'utilisation de services
2. **Gestion d'état centralisée** : Principe du Single Source of Truth
3. **Programmation réactive** : Utilisation des Signals Angular
4. **Bonnes pratiques Angular** : Séparation des responsabilités, DRY principle
5. **TypeScript avancé** : Utility types, interfaces, génériques

---

## 📝 Différences avec la Version 1

| Aspect | Version 1 | Version 2 |
|--------|-----------|-----------|
| **Communication** | @Input / @Output | Service centralisé |
| **État** | Local aux composants | Centralisé dans StudentService |
| **Réactivité** | Événements manuels | Signals automatiques |
| **Statistiques** | Calculées dans composants | Computed Signals |
| **Maintenance** | Difficile (code dupliqué) | Facile (code centralisé) |
| **Testabilité** | Complexe | Simplifiée |

---

## 🔗 Ressources

- [Angular Documentation](https://angular.dev)
- [Angular Signals Guide](https://angular.dev/guide/signals)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Angular CLI Documentation](https://angular.dev/tools/cli)

---

## 👨‍💻 Auteur

Projet académique - TP Angular - Gestion des Étudiants V2

---

## 📄 Licence

Ce projet est à usage éducatif uniquement. sous licence MIT.


```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
