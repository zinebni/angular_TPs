import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Student } from '@models/student.model';
import { Module } from '@models/module.model';
import { Control } from '@models/control.model';

/**
 * Service d'initialisation des données
 * Charge des données de démonstration dans le localStorage au premier lancement
 */
@Injectable({
  providedIn: 'root'
})
export class DataInitService {
  private readonly INIT_FLAG_KEY = 'data_initialized';

  constructor(private storageService: StorageService) {}

  /**
   * Initialise les données si ce n'est pas déjà fait
   */
  initializeData(): void {
    const isInitialized = this.storageService.getItem<boolean>(this.INIT_FLAG_KEY);
    
    if (!isInitialized) {
      this.loadMockData();
      this.storageService.setItem(this.INIT_FLAG_KEY, true);
      console.log('✅ Données de démonstration chargées avec succès');
    }
  }

  /**
   * Réinitialise toutes les données
   */
  resetData(): void {
    this.storageService.removeItem('students');
    this.storageService.removeItem('modules');
    this.storageService.removeItem('controls');
    this.storageService.removeItem(this.INIT_FLAG_KEY);
    this.loadMockData();
    this.storageService.setItem(this.INIT_FLAG_KEY, true);
    console.log('🔄 Données réinitialisées');
  }

  /**
   * Charge les données mockées
   */
  private loadMockData(): void {
    // Création des modules
    const modules: Module[] = [
      {
        id: 'mod-1',
        title: 'Programmation Web',
        code: 'INF101',
        coefficient: 3,
        semester: 1,
        controls: [
          {
            id: 'ctrl-1',
            title: 'TP1 - HTML/CSS',
            grade: 15,
            coefficient: 1,
            date: new Date('2024-01-15'),
            moduleId: 'mod-1'
          },
          {
            id: 'ctrl-2',
            title: 'TP2 - JavaScript',
            grade: 17,
            coefficient: 1,
            date: new Date('2024-02-10'),
            moduleId: 'mod-1'
          },
          {
            id: 'ctrl-3',
            title: 'Examen Final',
            grade: 14,
            coefficient: 2,
            date: new Date('2024-03-20'),
            moduleId: 'mod-1'
          }
        ]
      },
      {
        id: 'mod-2',
        title: 'Base de Données',
        code: 'INF102',
        coefficient: 3,
        semester: 1,
        controls: [
          {
            id: 'ctrl-4',
            title: 'TP1 - SQL',
            grade: 12,
            coefficient: 1,
            date: new Date('2024-01-20'),
            moduleId: 'mod-2'
          },
          {
            id: 'ctrl-5',
            title: 'Projet',
            grade: 16,
            coefficient: 2,
            date: new Date('2024-03-15'),
            moduleId: 'mod-2'
          }
        ]
      },
      {
        id: 'mod-3',
        title: 'Algorithmes et Structures de Données',
        code: 'INF103',
        coefficient: 4,
        semester: 1,
        controls: [
          {
            id: 'ctrl-6',
            title: 'DS1',
            grade: 13,
            coefficient: 1,
            date: new Date('2024-02-05'),
            moduleId: 'mod-3'
          },
          {
            id: 'ctrl-7',
            title: 'DS2',
            grade: 11,
            coefficient: 1,
            date: new Date('2024-03-10'),
            moduleId: 'mod-3'
          },
          {
            id: 'ctrl-8',
            title: 'Examen',
            grade: 15,
            coefficient: 2,
            date: new Date('2024-04-01'),
            moduleId: 'mod-3'
          }
        ]
      },
      {
        id: 'mod-4',
        title: 'Réseaux Informatiques',
        code: 'INF201',
        coefficient: 3,
        semester: 2,
        controls: [
          {
            id: 'ctrl-9',
            title: 'TP Cisco',
            grade: 14,
            coefficient: 1,
            date: new Date('2024-02-25'),
            moduleId: 'mod-4'
          },
          {
            id: 'ctrl-10',
            title: 'Examen',
            grade: 12,
            coefficient: 2,
            date: new Date('2024-04-15'),
            moduleId: 'mod-4'
          }
        ]
      }
    ];

    // Création des étudiants
    const students: Student[] = [
      {
        id: 'std-1',
        name: 'Alice Dupont',
        email: 'alice.dupont@email.com',
        registrationNumber: 'ETU2024001',
        modules: [modules[0], modules[1], modules[2]]
      },
      {
        id: 'std-2',
        name: 'Bob Martin',
        email: 'bob.martin@email.com',
        registrationNumber: 'ETU2024002',
        modules: [modules[0], modules[1], modules[2], modules[3]]
      },
      {
        id: 'std-3',
        name: 'Charlie Bernard',
        email: 'charlie.bernard@email.com',
        registrationNumber: 'ETU2024003',
        modules: [modules[0], modules[2]]
      }
    ];

    // Sauvegarde dans le localStorage
    this.storageService.setItem('modules', modules);
    this.storageService.setItem('students', students);
    
    // Extraction de tous les contrôles pour le service de contrôles
    const allControls: Control[] = modules.flatMap(m => m.controls);
    this.storageService.setItem('controls', allControls);
  }
}

