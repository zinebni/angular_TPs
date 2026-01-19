/**
 * Enum pour les types de champs disponibles dans le formulaire
 */
export enum FieldType {
  TEXT = 'text',
  NUMBER = 'number',
  EMAIL = 'email',
  TEXTAREA = 'textarea',
  SELECT = 'select',
  CHECKBOX = 'checkbox',
  RADIO = 'radio',
  DATE = 'date'
}

/**
 * Interface pour les options de champs (select, radio)
 */
export interface FieldOption {
  label: string;
  value: string;
}

/**
 * Interface pour les styles personnalisés d'un champ
 */
export interface FieldStyle {
  labelColor?: string;
  labelSize?: string;
  inputBorderColor?: string;
  inputBackgroundColor?: string;
}

/**
 * Interface principale pour un champ de formulaire
 */
export interface FormField {
  id: string;                    // Identifiant unique du champ
  label: string;                 // Label affiché pour le champ
  type: FieldType;               // Type du champ (text, email, etc.)
  placeholder?: string;          // Texte d'aide dans le champ
  required: boolean;             // Champ obligatoire ou non
  options?: FieldOption[];       // Options pour select/radio
  validation?: {                 // Règles de validation
    min?: number;
    max?: number;
    pattern?: string;
    minLength?: number;
    maxLength?: number;
  };
  style?: FieldStyle;            // Styles personnalisés
  order: number;                 // Ordre d'affichage du champ
}

