# ❓ Foire Aux Questions (FAQ)

## 🚀 Installation et Démarrage

### Q: Comment installer le projet ?
**R:** 
```bash
npm install
npm start
```
L'application sera accessible sur http://localhost:4200

### Q: J'ai une erreur "Cannot find module" lors de l'installation
**R:** Assurez-vous d'avoir Node.js 18+ installé :
```bash
node --version  # Doit être >= 18
npm --version   # Doit être >= 9
```

### Q: Le port 4200 est déjà utilisé
**R:** Lancez sur un autre port :
```bash
ng serve --port 4300
```

## 🔐 Authentification

### Q: Quels sont les identifiants de connexion ?
**R:** 
- **Admin:** username: `admin`, password: `admin123`
- **Étudiant 1:** username: `student1`, password: `student123`
- **Étudiant 2:** username: `student2`, password: `student123`

### Q: Comment ajouter un nouveau compte utilisateur ?
**R:** Modifiez le fichier `src/app/core/services/auth.service.ts` :
```typescript
private getMockUsers(): User[] {
  return [
    // ... utilisateurs existants
    {
      id: '4',
      username: 'nouveau_user',
      password: 'password123',
      role: UserRole.STUDENT,
      studentId: 'student-4'
    }
  ];
}
```

### Q: La session expire-t-elle ?
**R:** Oui, après 24 heures. Vous pouvez modifier la durée dans `src/environments/environment.ts` :
```typescript
sessionTimeout: 24 * 60 * 60 * 1000  // en millisecondes
```

## 💾 Données

### Q: Comment réinitialiser les données ?
**R:** Ouvrez la console du navigateur (F12) et exécutez :
```javascript
localStorage.clear()
```
Puis rafraîchissez la page (F5).

### Q: Où sont stockées les données ?
**R:** Dans le LocalStorage du navigateur. Ouvrez F12 > Application > Local Storage pour les voir.

### Q: Comment ajouter des données de démo personnalisées ?
**R:** Modifiez `src/app/core/services/data-init.service.ts` dans la méthode `initializeData()`.

### Q: Les données persistent-elles entre les sessions ?
**R:** Oui, tant que vous ne videz pas le LocalStorage ou ne changez pas de navigateur.

## 🎨 Interface

### Q: Comment changer le thème Material ?
**R:** Dans `angular.json`, changez le thème :
```json
"styles": [
  "@angular/material/prebuilt-themes/purple-green.css",  // au lieu de indigo-pink
  "src/styles.scss"
]
```

### Q: Comment personnaliser les couleurs ?
**R:** Modifiez `src/styles.scss` et ajoutez vos variables SCSS.

### Q: L'interface n'est pas responsive
**R:** L'interface est responsive. Testez avec F12 > Toggle Device Toolbar.

## 🔧 Développement

### Q: Comment créer un nouveau composant ?
**R:** 
```bash
ng generate component features/mon-composant --standalone
```

### Q: Comment ajouter un nouveau service ?
**R:** 
```bash
ng generate service core/services/mon-service
```

### Q: Les path aliases (@core, @shared) ne fonctionnent pas
**R:** Vérifiez que `tsconfig.json` contient :
```json
"paths": {
  "@core/*": ["src/app/core/*"],
  "@shared/*": ["src/app/shared/*"],
  "@models/*": ["src/app/models/*"]
}
```

### Q: Comment ajouter une nouvelle route ?
**R:** Modifiez `src/app/app.routes.ts` :
```typescript
{
  path: 'ma-route',
  loadComponent: () => import('./features/mon-composant/mon-composant.component')
    .then(m => m.MonComposantComponent),
  canActivate: [authGuard]
}
```

## 🐛 Problèmes Courants

### Q: Erreur "NullInjectorError: No provider for..."
**R:** Le service n'est pas fourni. Ajoutez `providedIn: 'root'` dans le décorateur `@Injectable()`.

### Q: Les changements ne s'affichent pas
**R:** 
1. Vérifiez que le serveur de dev tourne
2. Rafraîchissez le navigateur (Ctrl+F5)
3. Videz le cache du navigateur

### Q: Erreur de compilation TypeScript
**R:** Vérifiez :
1. Les imports sont corrects
2. Les types sont bien définis
3. Pas de fautes de frappe
4. `npm install` a bien été exécuté

### Q: "Cannot find module '@angular/material/...'"
**R:** Réinstallez Angular Material :
```bash
npm install @angular/material @angular/cdk
```

## 📊 Fonctionnalités

### Q: Comment ajouter un nouveau module académique ?
**R:** En tant qu'admin, allez sur le dashboard et cliquez sur "Ajouter un module" (fonctionnalité à implémenter).

### Q: Comment calculer la moyenne générale ?
**R:** La moyenne est calculée automatiquement par `StudentService.getStudentStats()` en pondérant par les coefficients.

### Q: Peut-on exporter les données en PDF ?
**R:** Actuellement, seul l'export JSON est disponible. L'export PDF est prévu pour une version future.

### Q: Comment ajouter des graphiques ?
**R:** Installez Chart.js ou D3.js :
```bash
npm install chart.js ng2-charts
```

## 🧪 Tests

### Q: Comment lancer les tests ?
**R:** 
```bash
npm test
```

### Q: Il n'y a pas de tests dans le projet
**R:** C'est correct, les tests sont prévus pour une version future. Vous pouvez les ajouter vous-même.

### Q: Comment créer un test pour un composant ?
**R:** 
```typescript
describe('MonComposant', () => {
  let component: MonComposant;
  let fixture: ComponentFixture<MonComposant>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MonComposant]
    });
    fixture = TestBed.createComponent(MonComposant);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

## 🚀 Déploiement

### Q: Comment déployer l'application ?
**R:** 
```bash
# Build de production
npm run build:prod

# Les fichiers sont dans dist/
# Uploadez-les sur votre hébergeur (Netlify, Vercel, etc.)
```

### Q: L'application ne fonctionne pas après déploiement
**R:** Vérifiez :
1. Le `base-href` est correct
2. Les routes sont configurées côté serveur (fallback vers index.html)
3. Les variables d'environnement sont correctes

### Q: Comment déployer sur GitHub Pages ?
**R:** 
```bash
ng add angular-cli-ghpages
ng deploy --base-href=/nom-repo/
```

## 🔄 Migration

### Q: Comment migrer vers un backend réel ?
**R:** 
1. Remplacez les appels LocalStorage par des appels HTTP
2. Utilisez HttpClient dans les services
3. Configurez les URLs d'API dans environment.ts
4. Ajoutez un interceptor pour les tokens

### Q: Comment ajouter une vraie base de données ?
**R:** Créez un backend (NestJS, Spring Boot, etc.) et connectez-le via HTTP.

## 📚 Apprentissage

### Q: Par où commencer pour apprendre ?
**R:** 
1. Lisez QUICKSTART.md
2. Testez l'application
3. Lisez README.md
4. Explorez les guides dans docs/

### Q: Quels concepts Angular sont couverts ?
**R:** Tous les concepts essentiels :
- Modules et Components
- Services et DI
- Routing et Guards
- Reactive Forms
- RxJS
- Pipes et Directives
- Material Design

### Q: Puis-je utiliser ce projet pour apprendre ?
**R:** Absolument ! C'est son objectif principal.

## 🤝 Contribution

### Q: Puis-je contribuer au projet ?
**R:** Oui ! Lisez CONTRIBUTING.md pour les guidelines.

### Q: Comment signaler un bug ?
**R:** Ouvrez une issue sur GitHub avec :
- Description du bug
- Étapes pour reproduire
- Comportement attendu vs actuel
- Captures d'écran si applicable

## 💡 Autres Questions

### Q: Le projet est-il maintenu ?
**R:** C'est un projet éducatif. Les contributions sont bienvenues.

### Q: Puis-je utiliser ce code dans mon projet commercial ?
**R:** Oui, le projet est sous licence MIT.

### Q: Y a-t-il une version avec backend ?
**R:** Pas encore, mais c'est prévu pour une version future.

### Q: Comment contacter les mainteneurs ?
**R:** Ouvrez une issue sur GitHub.

---

**Vous ne trouvez pas votre réponse ? Ouvrez une issue sur GitHub ! 🚀**

