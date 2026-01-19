import { Injectable } from '@angular/core';

/**
 * Service de gestion du localStorage
 * Centralise toutes les opérations de stockage local
 */
@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  /**
   * Récupère une valeur du localStorage
   * @param key - Clé de stockage
   * @returns La valeur parsée ou null si inexistante
   */
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Erreur lors de la lecture de ${key}:`, error);
      return null;
    }
  }

  /**
   * Stocke une valeur dans le localStorage
   * @param key - Clé de stockage
   * @param value - Valeur à stocker
   */
  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Erreur lors de l'écriture de ${key}:`, error);
    }
  }

  /**
   * Supprime une valeur du localStorage
   * @param key - Clé à supprimer
   */
  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Erreur lors de la suppression de ${key}:`, error);
    }
  }

  /**
   * Vide complètement le localStorage
   */
  clear(): void {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Erreur lors du nettoyage du localStorage:', error);
    }
  }

  /**
   * Vérifie si une clé existe dans le localStorage
   * @param key - Clé à vérifier
   * @returns true si la clé existe
   */
  has(key: string): boolean {
    return localStorage.getItem(key) !== null;
  }
}

