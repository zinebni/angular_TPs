/**
 * Énumération des rôles utilisateur
 */
export enum UserRole {
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN'
}

/**
 * Interface représentant un utilisateur
 */
export interface User {
  id: string;
  username: string;
  role: UserRole;
  email: string;
}
