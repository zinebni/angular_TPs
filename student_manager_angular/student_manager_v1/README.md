# 🎓 Système de Gestion des Étudiants - Version 1

## 📝 Description du Projet

Ce projet est une application Angular de gestion des étudiants développée dans le cadre d'un TP sur les composants Angular. Il s'agit de la **première version (v1)** qui se concentre sur la communication entre composants sans l'utilisation de services.

### 🎯 Objectifs Pédagogiques

Cette version démontre les concepts fondamentaux d'Angular :
- **Communication Parent-Enfant** : Utilisation de `@Input()` pour passer des données aux composants enfants
- **Communication Enfant-Parent** : Utilisation de `@Output()` et `EventEmitter` pour remonter des événements
- **Architecture en composants** : Décomposition de l'application en composants réutilisables
- **Gestion d'état local** : Stockage des données directement dans le composant parent

> **Note** : Une **version 2 (v2)** sera développée ultérieurement pour introduire la notion de **Services Angular** et centraliser la logique métier.

## 🏗️ Architecture de l'Application

L'application suit une architecture hiérarchique avec un composant principal qui coordonne les autres composants :

```
app-student-manager (Composant Parent)
├── app-search-bar (Recherche)
├── app-student-form (Formulaire d'ajout)
├── app-student-list (Liste des étudiants)
│   └── app-student-card (Carte étudiant - répétée)
├── app-student-detail (Détails de l'étudiant sélectionné)
└── app-stats (Statistiques)
```

### 📦 Composants

#### 1. **StudentManagerComponent** (Composant Principal)
- **Rôle** : Composant conteneur qui gère l'état de l'application
- **Responsabilités** :
  - Stocke la liste complète des étudiants
  - Gère la logique de recherche et de filtrage
  - Coordonne la communication entre tous les composants enfants
  - Maintient la référence de l'étudiant sélectionné
  - Calcule les statistiques

#### 2. **SearchBarComponent**
- **Communication** : `@Output() searchChanged` → Émet le terme de recherche
- **Rôle** : Barre de recherche pour filtrer les étudiants

#### 3. **StudentFormComponent**
- **Communication** : `@Output() studentAdded` → Émet les données du nouvel étudiant
- **Rôle** : Formulaire pour ajouter un nouvel étudiant

#### 4. **StudentListComponent**
- **Communication** :
  - `@Input() students` : Reçoit la liste filtrée des étudiants
  - `@Input() selectedStudentId` : Reçoit l'ID de l'étudiant sélectionné
  - `@Output() studentSelected` : Émet l'étudiant sélectionné
  - `@Output() studentDeleted` : Émet l'ID de l'étudiant à supprimer
- **Rôle** : Affiche la liste des étudiants

#### 5. **StudentCardComponent**
- **Communication** : Utilisé dans la liste pour afficher chaque étudiant
- **Rôle** : Carte visuelle pour un étudiant individuel

#### 6. **StudentDetailComponent**
- **Communication** : `@Input() student` → Reçoit l'étudiant à afficher
- **Rôle** : Affiche les détails complets de l'étudiant sélectionné

#### 7. **StatsComponent**
- **Communication** : `@Input() stats` → Reçoit les statistiques calculées
- **Rôle** : Affiche les statistiques de l'application

## 🔄 Flux de Communication

### Ajout d'un Étudiant
```
StudentFormComponent → (studentAdded) → StudentManagerComponent
                                         ↓
                                  Ajout dans la liste
                                         ↓
                          Mise à jour de StudentListComponent
```

### Recherche
```
SearchBarComponent → (searchChanged) → StudentManagerComponent
                                        ↓
                                  Filtrage de la liste
                                        ↓
                          Mise à jour de StudentListComponent
```

### Sélection d'un Étudiant
```
StudentListComponent → (studentSelected) → StudentManagerComponent
                                            ↓
                                   Stockage de selectedStudent
                                            ↓
                             Mise à jour de StudentDetailComponent
```

## 🚀 Installation et Lancement

### Prérequis
- Node.js (version 18+)
- Angular CLI version 20.3.6

### Installation

```bash
# Installer les dépendances
npm install
```

### Lancement du serveur de développement

```bash
npm start
# ou
ng serve
```

Ouvrez votre navigateur et accédez à `http://localhost:4200/`

## 🛠️ Technologies Utilisées

- **Angular** : 20.3.0
- **TypeScript** : Configuration stricte
- **Angular Standalone Components** : Pas de modules NgModule
- **Reactive Forms** : Pour la gestion des formulaires

## 📚 Concepts Angular Illustrés

### 1. **@Input() - Communication Parent → Enfant**
```typescript
@Component({...})
export class StudentListComponent {
  @Input() students: Student[] = [];
  @Input() selectedStudentId?: number;
}
```

### 2. **@Output() - Communication Enfant → Parent**
```typescript
@Component({...})
export class StudentFormComponent {
  @Output() studentAdded = new EventEmitter<Student>();
  
  onSubmit() {
    this.studentAdded.emit(newStudent);
  }
}
```

### 3. **Event Binding dans le Template**
```html
<app-student-form (studentAdded)="onStudentAdded($event)"></app-student-form>
```

### 4. **Property Binding dans le Template**
```html
<app-student-list [students]="filteredStudents"></app-student-list>
```

## 📋 Fonctionnalités

- ✅ Ajouter un étudiant avec nom, prénom, filière et niveau
- ✅ Afficher la liste des étudiants
- ✅ Rechercher un étudiant par nom ou prénom
- ✅ Sélectionner un étudiant pour voir ses détails
- ✅ Supprimer un étudiant
- ✅ Afficher des statistiques (nombre total, par filière, etc.)
- ✅ Interface responsive et moderne

## 🔜 Évolution vers la Version 2

La version 2 introduira :
- **Services Angular** : Centralisation de la logique métier
- **Injection de dépendances** : Utilisation du système DI d'Angular
- **Séparation des responsabilités** : Les composants ne géreront que la vue
- **Persistance des données** : Possibilité de sauvegarder les données

## 📖 Commandes Utiles

### Développement

```bash
# Démarrer le serveur de développement
npm start

# Builder le projet
npm run build

# Lancer les tests
npm test

# Builder en mode watch
npm run watch
```

### Angular CLI

```bash
# Générer un nouveau composant
ng generate component component-name

# Voir toutes les options de génération
ng generate --help

# Builder pour la production
ng build --configuration production
```

## 👨‍💻 Auteur

Projet développé dans le cadre d'un TP Angular - Version 1 (Communication entre composants)

## 📄 Licence

Ce projet est un exercice pédagogique.

---

**Version actuelle** : 1.0 (Sans Services)  
**Prochaine version** : 2.0 (Avec Services Angular)


```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
