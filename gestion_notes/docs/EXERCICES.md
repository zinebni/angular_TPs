# 🎯 Exercices Pratiques

Ce document propose des exercices pour approfondir votre compréhension d'Angular en modifiant et étendant l'application.

## 📋 Table des Matières

1. [Exercices Débutants](#exercices-débutants)
2. [Exercices Intermédiaires](#exercices-intermédiaires)
3. [Exercices Avancés](#exercices-avancés)
4. [Projets d'Extension](#projets-dextension)

---

## Exercices Débutants

### 🎓 Exercice 1: Modifier le Thème
**Objectif:** Comprendre Angular Material et le theming

**Tâches:**
1. Changez le thème Material de `indigo-pink` à `purple-green`
2. Modifiez les couleurs primaires dans `styles.scss`
3. Ajoutez un mode sombre (dark theme)

**Fichiers à modifier:**
- `angular.json`
- `src/styles.scss`

**Concepts:** Angular Material, SCSS, Theming

---

### 🎓 Exercice 2: Ajouter un Nouveau Pipe
**Objectif:** Créer et utiliser un pipe personnalisé

**Tâches:**
1. Créez un pipe `FullNamePipe` qui formate "Prénom NOM"
2. Utilisez-le dans la liste des étudiants
3. Ajoutez des tests unitaires

**Commande:**
```bash
ng generate pipe shared/pipes/full-name
```

**Exemple d'utilisation:**
```html
<td>{{ student | fullName }}</td>
```

**Concepts:** Pipes, Transformation de données

---

### 🎓 Exercice 3: Ajouter une Validation
**Objectif:** Comprendre les validateurs de formulaires

**Tâches:**
1. Ajoutez une validation pour l'âge de l'étudiant (18-99 ans)
2. Ajoutez une validation pour le numéro de téléphone
3. Affichez des messages d'erreur personnalisés

**Fichier à modifier:**
- `src/app/features/students/student-form-dialog/student-form-dialog.component.ts`

**Concepts:** Reactive Forms, Validators, Error Handling

---

### 🎓 Exercice 4: Créer une Directive
**Objectif:** Créer une directive personnalisée

**Tâches:**
1. Créez une directive `HoverHighlightDirective`
2. Elle doit changer la couleur de fond au survol
3. Utilisez-la sur les lignes du tableau

**Commande:**
```bash
ng generate directive shared/directives/hover-highlight
```

**Exemple d'utilisation:**
```html
<tr appHoverHighlight>...</tr>
```

**Concepts:** Directives, HostListener, Renderer2

---

## Exercices Intermédiaires

### 🎯 Exercice 5: Ajouter un Filtre de Recherche
**Objectif:** Implémenter une recherche en temps réel

**Tâches:**
1. Ajoutez un champ de recherche dans `students-list.component`
2. Filtrez les étudiants par nom en temps réel
3. Utilisez `debounceTime` pour optimiser

**Concepts:** RxJS, FormControl, debounceTime, filter

**Exemple de code:**
```typescript
searchControl = new FormControl('');

ngOnInit() {
  this.searchControl.valueChanges.pipe(
    debounceTime(300),
    distinctUntilChanged()
  ).subscribe(searchTerm => {
    this.filterStudents(searchTerm);
  });
}
```

---

### 🎯 Exercice 6: Ajouter une Pagination
**Objectif:** Implémenter la pagination avec Material

**Tâches:**
1. Ajoutez `MatPaginator` à la liste des étudiants
2. Configurez la pagination (10 éléments par page)
3. Gérez le changement de page

**Concepts:** Angular Material, Pagination, ViewChild

**Exemple:**
```typescript
@ViewChild(MatPaginator) paginator!: MatPaginator;

ngAfterViewInit() {
  this.dataSource.paginator = this.paginator;
}
```

---

### 🎯 Exercice 7: Ajouter un Tri
**Objectif:** Implémenter le tri des colonnes

**Tâches:**
1. Ajoutez `MatSort` au tableau
2. Rendez les colonnes triables
3. Gérez le tri multi-colonnes

**Concepts:** MatSort, MatTableDataSource

---

### 🎯 Exercice 8: Créer un Service de Notification
**Objectif:** Centraliser les notifications

**Tâches:**
1. Créez un `NotificationService`
2. Utilisez MatSnackBar pour afficher les messages
3. Remplacez tous les `console.log` par des notifications

**Commande:**
```bash
ng generate service core/services/notification
```

**Concepts:** Services, Singleton, MatSnackBar

---

### 🎯 Exercice 9: Ajouter des Statistiques
**Objectif:** Créer des graphiques avec Chart.js

**Tâches:**
1. Installez Chart.js et ng2-charts
2. Créez un graphique des moyennes par module
3. Ajoutez un graphique de répartition des notes

**Installation:**
```bash
npm install chart.js ng2-charts
```

**Concepts:** Third-party libraries, Data visualization

---

## Exercices Avancés

### 🚀 Exercice 10: Implémenter un Cache
**Objectif:** Optimiser les performances avec un cache

**Tâches:**
1. Créez un `CacheService`
2. Mettez en cache les données des étudiants
3. Ajoutez une expiration du cache (5 minutes)
4. Invalidez le cache lors des modifications

**Concepts:** Caching, Performance, RxJS shareReplay

---

### 🚀 Exercice 11: Ajouter des Tests Unitaires
**Objectif:** Tester les composants et services

**Tâches:**
1. Testez `StudentService` (CRUD operations)
2. Testez `AuthService` (login/logout)
3. Testez `StudentListComponent`
4. Atteignez 80% de couverture de code

**Commande:**
```bash
npm test
ng test --code-coverage
```

**Concepts:** Unit Testing, Jasmine, Karma, TestBed

---

### 🚀 Exercice 12: Implémenter le Drag & Drop
**Objectif:** Réorganiser les étudiants par drag & drop

**Tâches:**
1. Utilisez `@angular/cdk/drag-drop`
2. Permettez de réorganiser les lignes du tableau
3. Sauvegardez l'ordre dans LocalStorage

**Concepts:** CDK, Drag & Drop, User Interaction

---

### 🚀 Exercice 13: Ajouter l'Internationalisation
**Objectif:** Supporter plusieurs langues

**Tâches:**
1. Installez `@angular/localize`
2. Créez des traductions (FR, EN)
3. Ajoutez un sélecteur de langue
4. Traduisez toute l'interface

**Commande:**
```bash
ng add @angular/localize
```

**Concepts:** i18n, Localization, Translation

---

### 🚀 Exercice 14: Créer un Guard CanDeactivate
**Objectif:** Prévenir la perte de données

**Tâches:**
1. Créez un `UnsavedChangesGuard`
2. Avertissez l'utilisateur s'il quitte un formulaire non sauvegardé
3. Utilisez un dialogue de confirmation

**Concepts:** Guards, CanDeactivate, Form State

---

### 🚀 Exercice 15: Implémenter un State Management
**Objectif:** Utiliser NgRx pour la gestion d'état

**Tâches:**
1. Installez NgRx
2. Créez un store pour les étudiants
3. Implémentez actions, reducers, selectors
4. Utilisez les DevTools

**Installation:**
```bash
ng add @ngrx/store
ng add @ngrx/store-devtools
```

**Concepts:** State Management, Redux Pattern, NgRx

---

## Projets d'Extension

### 📦 Projet 1: Module de Gestion des Absences
**Durée estimée:** 4-6 heures

**Fonctionnalités:**
- Enregistrer les absences par étudiant
- Justifier les absences
- Calculer le taux d'assiduité
- Alertes pour trop d'absences

**Nouveaux concepts:**
- Gestion de dates
- Calculs complexes
- Alertes conditionnelles

---

### 📦 Projet 2: Système de Messagerie
**Durée estimée:** 6-8 heures

**Fonctionnalités:**
- Messagerie entre admin et étudiants
- Notifications de nouveaux messages
- Historique des conversations
- Pièces jointes (simulation)

**Nouveaux concepts:**
- Real-time updates (simulation)
- File handling
- Complex state management

---

### 📦 Projet 3: Export PDF des Bulletins
**Durée estimée:** 3-4 heures

**Fonctionnalités:**
- Générer un PDF du bulletin
- Template professionnel
- Logo et en-tête personnalisés
- Téléchargement automatique

**Librairie:**
```bash
npm install jspdf jspdf-autotable
```

**Nouveaux concepts:**
- PDF generation
- Document formatting
- File download

---

### 📦 Projet 4: PWA (Progressive Web App)
**Durée estimée:** 2-3 heures

**Fonctionnalités:**
- Fonctionnement offline
- Installation sur mobile
- Notifications push
- Service Worker

**Commande:**
```bash
ng add @angular/pwa
```

**Nouveaux concepts:**
- Service Workers
- Offline functionality
- App manifest

---

### 📦 Projet 5: Backend avec NestJS
**Durée estimée:** 10-15 heures

**Fonctionnalités:**
- API REST complète
- Base de données (PostgreSQL/MongoDB)
- Authentification JWT réelle
- Upload de fichiers

**Nouveaux concepts:**
- Backend development
- Database design
- API design
- Full-stack integration

---

## 💡 Conseils pour les Exercices

### Méthodologie
1. **Lisez** l'exercice en entier avant de commencer
2. **Planifiez** votre approche
3. **Recherchez** la documentation si nécessaire
4. **Testez** au fur et à mesure
5. **Commitez** régulièrement vos changements

### Ressources
- [Documentation Angular](https://angular.io/docs)
- [Angular Material](https://material.angular.io)
- [RxJS Documentation](https://rxjs.dev)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/angular)

### Debugging
- Utilisez les DevTools du navigateur
- Ajoutez des `console.log` stratégiques
- Utilisez le debugger TypeScript
- Vérifiez la console pour les erreurs

---

## 🎓 Parcours d'Apprentissage Recommandé

### Semaine 1: Bases
- Exercices 1-4 (Débutants)
- Lire toute la documentation

### Semaine 2: Intermédiaire
- Exercices 5-9
- Projet 1 (Absences)

### Semaine 3: Avancé
- Exercices 10-14
- Projet 3 (PDF)

### Semaine 4: Expert
- Exercice 15 (NgRx)
- Projet 5 (Backend)

---

## ✅ Validation des Exercices

Pour chaque exercice, assurez-vous de :
- [ ] Le code compile sans erreur
- [ ] L'application fonctionne correctement
- [ ] Le code est propre et commenté
- [ ] Les bonnes pratiques sont respectées
- [ ] La fonctionnalité est testée

---

**Bon courage et bon apprentissage ! 🚀**

