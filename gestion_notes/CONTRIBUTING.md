# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer à ce projet éducatif Angular !

## 🎯 Objectif du Projet

Ce projet est une **application pédagogique** conçue pour :
- Enseigner les concepts Angular
- Servir de base pour des TPs
- Démontrer les best practices
- Fournir un code de référence

## 📋 Comment Contribuer

### 1. Types de Contributions Acceptées

#### ✅ Bienvenues
- 🐛 Corrections de bugs
- 📝 Améliorations de la documentation
- ✨ Nouvelles fonctionnalités pédagogiques
- 🎨 Améliorations UI/UX
- ♿ Améliorations d'accessibilité
- 🧪 Ajout de tests
- 🌐 Traductions (i18n)

#### ⚠️ À Discuter d'Abord
- Changements majeurs d'architecture
- Nouvelles dépendances
- Modifications du scope pédagogique

### 2. Processus de Contribution

#### Étape 1 : Fork et Clone
```bash
# Fork le projet sur GitHub
# Puis clone votre fork
git clone https://github.com/VOTRE_USERNAME/gestion-notes-angular.git
cd gestion-notes-angular
```

#### Étape 2 : Créer une Branche
```bash
git checkout -b feature/ma-nouvelle-fonctionnalite
# ou
git checkout -b fix/correction-bug
```

#### Étape 3 : Développer
```bash
# Installer les dépendances
npm install

# Lancer en mode développement
npm start

# Faire vos modifications
# ...
```

#### Étape 4 : Tester
```bash
# Vérifier que l'application fonctionne
npm start

# Lancer les tests (si disponibles)
npm test

# Vérifier le build
npm run build
```

#### Étape 5 : Commit
```bash
git add .
git commit -m "feat: ajouter nouvelle fonctionnalité X"
# ou
git commit -m "fix: corriger le bug Y"
```

**Format des messages de commit :**
- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `style:` Formatage, style
- `refactor:` Refactoring
- `test:` Ajout de tests
- `chore:` Maintenance

#### Étape 6 : Push et Pull Request
```bash
git push origin feature/ma-nouvelle-fonctionnalite
```

Puis créez une Pull Request sur GitHub avec :
- Description claire des changements
- Captures d'écran si UI
- Tests effectués
- Documentation mise à jour

## 📝 Standards de Code

### TypeScript
```typescript
// ✅ Bon
export class StudentService {
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  
  getAll(): Observable<Student[]> {
    return this.studentsSubject.asObservable();
  }
}

// ❌ Mauvais
export class StudentService {
  students = [];
  
  getAll() {
    return this.students;
  }
}
```

### Nommage
- **Fichiers:** `kebab-case.component.ts`
- **Classes:** `PascalCase`
- **Variables:** `camelCase`
- **Constantes:** `UPPER_SNAKE_CASE`
- **Interfaces:** `PascalCase` (sans préfixe I)

### Commentaires
```typescript
/**
 * Service de gestion des étudiants
 * Fournit les opérations CRUD et les statistiques
 */
@Injectable({ providedIn: 'root' })
export class StudentService {
  /**
   * Récupère tous les étudiants
   * @returns Observable de la liste des étudiants
   */
  getAll(): Observable<Student[]> {
    return this.studentsSubject.asObservable();
  }
}
```

### Structure
- Un composant = un dossier
- Fichiers organisés par type
- Imports groupés et ordonnés
- Exports via barrel files (index.ts)

## 🧪 Tests

### Tests Unitaires
```typescript
describe('StudentService', () => {
  let service: StudentService;
  
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });
  
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  
  it('should return all students', (done) => {
    service.getAll().subscribe(students => {
      expect(students).toBeDefined();
      expect(Array.isArray(students)).toBe(true);
      done();
    });
  });
});
```

## 📚 Documentation

### Documenter les Nouvelles Fonctionnalités
- Ajouter des commentaires dans le code
- Mettre à jour le README.md si nécessaire
- Créer un guide dans `docs/` si complexe
- Ajouter des exemples d'utilisation

### Format de Documentation
```markdown
# Titre de la Fonctionnalité

## Introduction
Brève description...

## Utilisation
```typescript
// Exemple de code
```

## Concepts
Explication des concepts...

## Bonnes Pratiques
- ✅ À faire
- ❌ À éviter
```

## 🎨 UI/UX

### Angular Material
- Utiliser les composants Material existants
- Respecter le thème indigo-pink
- Assurer la cohérence visuelle
- Tester la responsivité

### Accessibilité
- Ajouter les attributs ARIA
- Assurer la navigation au clavier
- Contraste suffisant
- Labels explicites

## 🐛 Signaler un Bug

### Template de Bug Report
```markdown
**Description**
Description claire du bug

**Étapes pour Reproduire**
1. Aller à '...'
2. Cliquer sur '...'
3. Voir l'erreur

**Comportement Attendu**
Ce qui devrait se passer

**Comportement Actuel**
Ce qui se passe réellement

**Captures d'Écran**
Si applicable

**Environnement**
- OS: [e.g. Windows 10]
- Navigateur: [e.g. Chrome 120]
- Version Angular: [e.g. 17.0.0]
```

## 💡 Proposer une Fonctionnalité

### Template de Feature Request
```markdown
**Problème à Résoudre**
Quel problème cette fonctionnalité résout-elle ?

**Solution Proposée**
Description de la solution

**Alternatives Considérées**
Autres solutions envisagées

**Valeur Pédagogique**
En quoi cela aide-t-il l'apprentissage ?
```

## ✅ Checklist avant Pull Request

- [ ] Le code compile sans erreur
- [ ] L'application fonctionne correctement
- [ ] Les tests passent (si applicable)
- [ ] La documentation est à jour
- [ ] Le code suit les standards du projet
- [ ] Les commentaires sont clairs
- [ ] Pas de console.log oubliés
- [ ] Les imports sont propres

## 🙏 Remerciements

Merci de contribuer à ce projet éducatif et d'aider la communauté Angular !

## 📞 Questions ?

Si vous avez des questions :
1. Consultez la documentation dans `docs/`
2. Ouvrez une issue sur GitHub
3. Examinez les Pull Requests existantes

---

**Ensemble, rendons l'apprentissage d'Angular plus accessible ! 🚀**

