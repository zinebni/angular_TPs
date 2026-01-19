"# 🎓 Student Manager Angular

Application de gestion des étudiants développée en Angular avec deux versions illustrant différentes approches architecturales.

## 📁 Structure du Projet

```
student_manager_angular/
├── student_manager_v1/    # Version 1 - Communication Parent-Enfant
└── student_manager_v2/    # Version 2 - Service Centralisé
```

## 🔄 Versions

### Version 1 - Communication Parent-Enfant

**Architecture** : Communication directe entre composants via `@Input()` et `@Output()`

**Caractéristiques** :
- ❌ Pas de service
- 🔄 Logique dans le composant parent `StudentManagerComponent`
- 📤 `@Output()` pour remonter les événements
- 📥 `@Input()` pour passer les données

**Composants** :
```
StudentManagerComponent (Parent)
├── SearchBarComponent
├── StudentFormComponent
├── StudentListComponent
│   └── StudentCardComponent
├── StudentDetailComponent
└── StatsComponent
```

### Version 2 - Service Centralisé ⭐

**Architecture** : Service injectable avec Signals (Angular 17+)

**Caractéristiques** :
- ✅ `StudentService` centralisé
- ⚡ Signals pour la réactivité
- 📊 Computed Signals pour les statistiques
- 🎯 Séparation des responsabilités

**Avantages** :
- État global partagé
- Code maintenable et réutilisable
- Mise à jour automatique des composants
- Meilleure testabilité

## 🚀 Démarrage Rapide

### Version 1

```bash
cd student_manager_v1
npm install
ng serve
```

### Version 2

```bash
cd student_manager_v2
npm install
ng serve
```

Accédez à : `http://localhost:4200`

## 📋 Fonctionnalités

- ➕ Ajouter un étudiant
- ✏️ Modifier un étudiant
- 🗑️ Supprimer un étudiant
- 🔍 Rechercher par nom/prénom
- 📊 Statistiques en temps réel
- 👁️ Voir les détails d'un étudiant

## 🛠️ Technologies

- **Angular** 20.3.0
- **TypeScript**
- **Standalone Components**
- **Signals** (V2)
- **Reactive Forms**

## 📊 Comparaison des Versions

| Aspect | Version 1 | Version 2 |
|--------|-----------|-----------|
| **Communication** | @Input / @Output | Service |
| **État** | Local (composant parent) | Centralisé (service) |
| **Réactivité** | Événements manuels | Signals |
| **Statistiques** | Calculées manuellement | Computed Signals |
| **Scalabilité** | Limitée | Excellente |

## 🎯 Objectifs Pédagogiques

**V1** : Comprendre la communication entre composants Angular  
**V2** : Maîtriser les services injectables et la gestion d'état avec Signals

## 📝 Commandes Utiles

```bash
# Serveur de développement
ng serve

# Build production
ng build

# Tests
ng test

# Générer un composant
ng generate component nom-composant
```

## 👨‍💻 Prérequis

- Node.js 18+
- Angular CLI 20+
- npm 9+

---

**TP Angular** - Gestion des Étudiants  
Versions 1 & 2
" 

