import { Module } from './module.model';

/**
 * Interface représentant un étudiant
 * Un étudiant est inscrit à plusieurs modules
 */
export interface Student {
  id: string;
  name: string;
  email: string;
  registrationNumber: string; // Numéro d'inscription
  modules: Module[]; // Modules auxquels l'étudiant est inscrit
  avatar?: string; // URL de l'avatar (optionnel)
}

/**
 * Interface pour créer ou modifier un étudiant
 */
export interface StudentFormData {
  name: string;
  email: string;
  registrationNumber: string;
  avatar?: string;
}

/**
 * Interface pour les statistiques d'un étudiant
 */
export interface StudentStats {
  studentId: string;
  studentName: string;
  generalAverage: number; // Moyenne générale
  totalModules: number;
  passedModules: number; // Nombre de modules validés (>= 10)
  failedModules: number; // Nombre de modules échoués (< 10)
  rank?: number; // Classement de l'étudiant
}

/**
 * Interface pour le bulletin d'un étudiant
 */
export interface StudentReport {
  student: Student;
  stats: StudentStats;
  moduleAverages: Array<{
    moduleId: string;
    moduleName: string;
    moduleCode: string;
    average: number;
    coefficient: number;
    passed: boolean;
  }>;
}

