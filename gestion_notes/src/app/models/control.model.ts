/**
 * Interface représentant un contrôle (évaluation/note)
 * Un contrôle appartient à un module et contient une note
 */
export interface Control {
  id: string;
  title: string;
  grade: number; // Note sur 20
  coefficient?: number; // Coefficient du contrôle (par défaut 1)
  date?: Date;
  moduleId: string; // ID du module auquel appartient ce contrôle
}

/**
 * Interface pour créer ou modifier un contrôle
 */
export interface ControlFormData {
  title: string;
  grade: number;
  coefficient?: number;
  date?: Date;
  moduleId: string;
}

/**
 * Interface pour les statistiques d'un contrôle
 */
export interface ControlStats {
  controlId: string;
  average: number;
  min: number;
  max: number;
  passRate: number; // Pourcentage de réussite (>= 10)
}

