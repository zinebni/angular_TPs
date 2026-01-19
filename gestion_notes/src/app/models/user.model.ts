/**
 * Interface représentant un utilisateur du système
 * Utilisé pour l'authentification et la gestion des rôles
 */
export interface User {
  id: string;
  username: string;
  password: string;
  role: UserRole;
  studentId?: string; // ID de l'étudiant associé si role = 'student'
}

/**
 * Énumération des rôles disponibles dans l'application
 */
export enum UserRole {
  ADMIN = 'admin',
  STUDENT = 'student'
}

/**
 * Interface pour les données de connexion
 */
export interface LoginCredentials {
  username: string;
  password: string;
}

/**
 * Interface pour la session utilisateur courante
 */
export interface AuthSession {
  user: User;
  token: string; // Token simulé pour l'authentification
  expiresAt: number;
}

