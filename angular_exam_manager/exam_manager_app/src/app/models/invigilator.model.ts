/**
 * Interface représentant un surveillant
 */
export interface Invigilator {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  available: boolean;
}
