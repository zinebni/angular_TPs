import { FormField } from './field.model';

/**
 * Interface pour un formulaire complet
 */
export interface Form {
  id: string;                    // Identifiant unique du formulaire
  title: string;                 // Titre du formulaire
  description?: string;          // Description optionnelle
  fields: FormField[];           // Liste des champs du formulaire
  createdAt: Date;               // Date de création
  updatedAt: Date;               // Date de dernière modification
  published: boolean;            // Statut de publication
  responseCount?: number;        // Nombre de réponses reçues
}

/**
 * Interface pour une réponse à un formulaire
 */
export interface FormResponse {
  id: string;                    // Identifiant unique de la réponse
  formId: string;                // ID du formulaire associé
  answers: { [fieldId: string]: any };  // Réponses par ID de champ
  submittedAt: Date;             // Date de soumission
}

/**
 * Interface pour les statistiques d'un formulaire
 */
export interface FormStats {
  formId: string;
  formTitle: string;
  responseCount: number;
  createdAt: Date;
  lastResponseAt?: Date;
}

