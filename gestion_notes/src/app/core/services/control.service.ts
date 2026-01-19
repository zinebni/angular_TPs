import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Control, ControlFormData, ControlStats } from '@models/control.model';
import { StorageService } from './storage.service';

/**
 * Service de gestion des contrôles (évaluations/notes)
 * CRUD complet avec sauvegarde dans LocalStorage
 */
@Injectable({
  providedIn: 'root'
})
export class ControlService {
  private readonly STORAGE_KEY = 'controls';
  private controlsSubject = new BehaviorSubject<Control[]>([]);
  public controls$ = this.controlsSubject.asObservable();

  constructor(private storageService: StorageService) {
    this.loadControls();
  }

  /**
   * Récupère tous les contrôles
   */
  getAll(): Observable<Control[]> {
    return this.controls$;
  }

  /**
   * Récupère un contrôle par son ID
   */
  getById(id: string): Observable<Control | undefined> {
    return this.controls$.pipe(
      map(controls => controls.find(c => c.id === id))
    );
  }

  /**
   * Récupère les contrôles d'un module spécifique
   */
  getByModuleId(moduleId: string): Observable<Control[]> {
    return this.controls$.pipe(
      map(controls => controls.filter(c => c.moduleId === moduleId))
    );
  }

  /**
   * Crée un nouveau contrôle
   */
  create(formData: ControlFormData): Observable<Control> {
    const newControl: Control = {
      id: this.generateId(),
      title: formData.title,
      grade: formData.grade,
      coefficient: formData.coefficient || 1,
      date: formData.date || new Date(),
      moduleId: formData.moduleId
    };

    const controls = [...this.controlsSubject.value, newControl];
    this.saveControls(controls);
    return this.getById(newControl.id) as Observable<Control>;
  }

  /**
   * Met à jour un contrôle existant
   */
  update(id: string, formData: Partial<ControlFormData>): Observable<Control | undefined> {
    const controls = this.controlsSubject.value.map(control =>
      control.id === id ? { ...control, ...formData } : control
    );
    this.saveControls(controls);
    return this.getById(id);
  }

  /**
   * Supprime un contrôle
   */
  delete(id: string): Observable<boolean> {
    const controls = this.controlsSubject.value.filter(c => c.id !== id);
    this.saveControls(controls);
    return new BehaviorSubject(true).asObservable();
  }

  /**
   * Calcule les statistiques d'un contrôle
   */
  getControlStats(controlId: string): Observable<ControlStats | undefined> {
    return this.getById(controlId).pipe(
      map(control => {
        if (!control) return undefined;

        // Dans un vrai système, on calculerait les stats sur tous les étudiants
        // Ici, on retourne des stats basiques
        return {
          controlId: control.id,
          average: control.grade,
          min: control.grade,
          max: control.grade,
          passRate: control.grade >= 10 ? 100 : 0
        };
      })
    );
  }

  /**
   * Calcule la moyenne des contrôles d'un module
   */
  getModuleAverage(moduleId: string): Observable<number> {
    return this.getByModuleId(moduleId).pipe(
      map(controls => {
        if (controls.length === 0) return 0;

        const totalGrades = controls.reduce((sum, control) => 
          sum + (control.grade * (control.coefficient || 1)), 0
        );
        const totalCoefficients = controls.reduce((sum, control) => 
          sum + (control.coefficient || 1), 0
        );

        return totalCoefficients > 0 ? 
          Math.round((totalGrades / totalCoefficients) * 100) / 100 : 0;
      })
    );
  }

  /**
   * Charge les contrôles depuis le localStorage
   */
  private loadControls(): void {
    const controls = this.storageService.getItem<Control[]>(this.STORAGE_KEY) || [];
    this.controlsSubject.next(controls);
  }

  /**
   * Sauvegarde les contrôles dans le localStorage
   */
  private saveControls(controls: Control[]): void {
    this.storageService.setItem(this.STORAGE_KEY, controls);
    this.controlsSubject.next(controls);
  }

  /**
   * Génère un ID unique
   */
  private generateId(): string {
    return 'ctrl-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);
  }
}

