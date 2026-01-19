# 🛠️ Commandes Utiles

Ce fichier regroupe toutes les commandes utiles pour travailler avec ce projet Angular.

## 📦 Installation

### Installer les Dépendances
```bash
npm install
```

### Installer Angular CLI Globalement
```bash
npm install -g @angular/cli
```

## 🚀 Développement

### Lancer le Serveur de Développement
```bash
npm start
# ou
npm run dev
# ou
ng serve
```

L'application sera accessible sur **http://localhost:4200**

### Lancer avec Ouverture Automatique du Navigateur
```bash
npm start
# (configuré avec --open dans package.json)
```

### Lancer sur un Port Spécifique
```bash
ng serve --port 4300
```

### Lancer en Mode Production
```bash
npm run serve:prod
```

## 🏗️ Build

### Build de Développement
```bash
npm run build
# ou
ng build
```

Les fichiers seront dans `dist/`

### Build de Production
```bash
npm run build:prod
# ou
ng build --configuration production
```

Build optimisé avec :
- Minification
- Tree-shaking
- AOT compilation
- Optimisation des bundles

### Build avec Watch
```bash
npm run watch
# ou
ng build --watch --configuration development
```

Rebuild automatique à chaque modification

## 🧪 Tests

### Lancer les Tests Unitaires
```bash
npm test
# ou
ng test
```

### Tests avec Coverage
```bash
ng test --code-coverage
```

Le rapport sera dans `coverage/`

### Tests en Mode Headless (CI)
```bash
ng test --watch=false --browsers=ChromeHeadless
```

## 🔍 Linting

### Vérifier le Code
```bash
npm run lint
# ou
ng lint
```

### Corriger Automatiquement
```bash
ng lint --fix
```

## 📊 Analyse

### Analyser la Taille des Bundles
```bash
ng build --stats-json
npx webpack-bundle-analyzer dist/stats.json
```

### Vérifier les Dépendances Obsolètes
```bash
npm outdated
```

### Mettre à Jour les Dépendances
```bash
# Mise à jour mineure
npm update

# Mise à jour majeure (attention !)
npx npm-check-updates -u
npm install
```

## 🧹 Nettoyage

### Nettoyer le Cache Angular
```bash
ng cache clean
```

### Supprimer node_modules et Réinstaller
```bash
rm -rf node_modules package-lock.json
npm install
```

### Nettoyer le Build
```bash
rm -rf dist
```

## 🔧 Génération de Code

### Générer un Composant
```bash
ng generate component features/nom-composant
# ou
ng g c features/nom-composant
```

### Générer un Composant Standalone
```bash
ng g c features/nom-composant --standalone
```

### Générer un Service
```bash
ng generate service core/services/nom-service
# ou
ng g s core/services/nom-service
```

### Générer un Guard
```bash
ng generate guard core/guards/nom-guard
# ou
ng g g core/guards/nom-guard
```

### Générer un Pipe
```bash
ng generate pipe shared/pipes/nom-pipe
# ou
ng g p shared/pipes/nom-pipe
```

### Générer une Directive
```bash
ng generate directive shared/directives/nom-directive
# ou
ng g d shared/directives/nom-directive
```

### Générer un Module
```bash
ng generate module features/nom-module
# ou
ng g m features/nom-module
```

### Générer une Interface
```bash
ng generate interface models/nom-interface
# ou
ng g i models/nom-interface
```

## 💾 LocalStorage

### Réinitialiser les Données
Ouvrir la console du navigateur (F12) et exécuter :
```javascript
localStorage.clear()
```
Puis rafraîchir la page (F5)

### Voir les Données Stockées
```javascript
// Voir toutes les clés
Object.keys(localStorage)

// Voir les étudiants
JSON.parse(localStorage.getItem('students'))

// Voir la session
JSON.parse(localStorage.getItem('auth_session'))
```

### Modifier Manuellement les Données
```javascript
// Récupérer les étudiants
let students = JSON.parse(localStorage.getItem('students'))

// Modifier
students[0].name = "Nouveau Nom"

// Sauvegarder
localStorage.setItem('students', JSON.stringify(students))

// Rafraîchir la page
location.reload()
```

## 🌐 Serveur de Production

### Installer un Serveur HTTP Simple
```bash
npm install -g http-server
```

### Servir le Build de Production
```bash
# Build
npm run build:prod

# Servir
cd dist/gestion-notes
http-server -p 8080
```

Accessible sur **http://localhost:8080**

## 🔄 Git

### Initialiser Git (si pas déjà fait)
```bash
git init
git add .
git commit -m "Initial commit"
```

### Créer une Branche
```bash
git checkout -b feature/ma-fonctionnalite
```

### Commit
```bash
git add .
git commit -m "feat: ajouter nouvelle fonctionnalité"
```

### Push
```bash
git push origin main
```

## 📱 PWA (Future)

### Ajouter le Support PWA
```bash
ng add @angular/pwa
```

## 🌍 Internationalisation (Future)

### Ajouter i18n
```bash
ng add @angular/localize
```

## 🎨 Angular Material

### Ajouter un Nouveau Composant Material
Déjà installé, mais pour référence :
```bash
ng add @angular/material
```

## 📊 Performance

### Analyser les Performances
```bash
# Build avec source maps
ng build --source-map

# Analyser avec Chrome DevTools
# Ouvrir l'application
# F12 > Performance > Record
```

### Vérifier le Bundle Size
```bash
ng build --stats-json
```

## 🐛 Debug

### Lancer en Mode Debug
```bash
ng serve --source-map
```

### Voir les Logs Détaillés
```bash
ng serve --verbose
```

## 📦 Dépendances

### Ajouter une Dépendance
```bash
npm install nom-package
```

### Ajouter une Dépendance de Dev
```bash
npm install --save-dev nom-package
```

### Supprimer une Dépendance
```bash
npm uninstall nom-package
```

## 🔐 Sécurité

### Vérifier les Vulnérabilités
```bash
npm audit
```

### Corriger les Vulnérabilités
```bash
npm audit fix
```

### Corriger les Vulnérabilités (Force)
```bash
npm audit fix --force
```

## 📝 Documentation

### Générer la Documentation du Code
```bash
# Installer Compodoc
npm install -g @compodoc/compodoc

# Générer la doc
compodoc -p tsconfig.json

# Servir la doc
compodoc -s
```

## 🚀 Déploiement

### Build pour Déploiement
```bash
npm run build:prod
```

### Déployer sur GitHub Pages
```bash
ng deploy --base-href=/gestion-notes-angular/
```

### Déployer sur Netlify/Vercel
```bash
# Build
npm run build:prod

# Upload le dossier dist/gestion-notes
```

## 💡 Astuces

### Ouvrir VS Code
```bash
code .
```

### Voir la Version d'Angular
```bash
ng version
```

### Mettre à Jour Angular
```bash
ng update @angular/cli @angular/core
```

### Créer un Alias (Bash/Zsh)
```bash
# Ajouter dans ~/.bashrc ou ~/.zshrc
alias ngstart="npm start"
alias ngbuild="npm run build:prod"
alias ngtest="npm test"
```

## 📚 Ressources

### Documentation Officielle
- Angular: https://angular.io/docs
- Angular Material: https://material.angular.io
- RxJS: https://rxjs.dev

### Outils Utiles
- Angular DevTools (Extension Chrome)
- Augury (Extension Chrome - deprecated)
- RxJS DevTools (Extension Chrome)

---

**Gardez ce fichier à portée de main pour un accès rapide aux commandes ! 🚀**

