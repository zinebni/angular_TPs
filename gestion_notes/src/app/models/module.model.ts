import { Control } from './control.model';

/**
 * Interface représentant un module académique
 * Un module contient plusieurs contrôles
 */
export interface Module {
  id: string;
  title: string;
  code: string; // Code du module (ex: "INF101")
  coefficient: number; // Coefficient du module
  semester: number; // Semestre (1 ou 2)
  controls: Control[];
}

/**
 * Interface pour créer ou modifier un module
 */
export interface ModuleFormData {
  title: string;
  code: string;
  coefficient: number;
  semester: number;
}

/**
 * Interface pour les statistiques d'un module
 */
export interface ModuleStats {
  moduleId: string;
  moduleName: string;
  average: number; // Moyenne du module
  controlsCount: number;
  passed: boolean; // Si la moyenne >= 10
}

/**
 * Interface pour la moyenne d'un étudiant dans un module
 */
export interface StudentModuleAverage {
  studentId: string;
  moduleId: string;
  moduleName: string;
  average: number;
  coefficient: number;
}

