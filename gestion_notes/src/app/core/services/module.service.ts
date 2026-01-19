import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Module, ModuleFormData, ModuleStats } from '@models/module.model';
import { StorageService } from './storage.service';

/**
 * Service de gestion des modules académiques
 * CRUD complet avec sauvegarde dans LocalStorage
 */
@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  private readonly STORAGE_KEY = 'modules';
  private modulesSubject = new BehaviorSubject<Module[]>([]);
  public modules$ = this.modulesSubject.asObservable();

  constructor(private storageService: StorageService) {
    this.loadModules();
  }

  /**
   * Récupère tous les modules
   */
  getAll(): Observable<Module[]> {
    return this.modules$;
  }

  /**
   * Récupère un module par son ID
   */
  getById(id: string): Observable<Module | undefined> {
    return this.modules$.pipe(
      map(modules => modules.find(m => m.id === id))
    );
  }

  /**
   * Récupère les modules par semestre
   */
  getBySemester(semester: number): Observable<Module[]> {
    return this.modules$.pipe(
      map(modules => modules.filter(m => m.semester === semester))
    );
  }

  /**
   * Crée un nouveau module
   */
  create(formData: ModuleFormData): Observable<Module> {
    const newModule: Module = {
      id: this.generateId(),
      ...formData,
      controls: []
    };

    const modules = [...this.modulesSubject.value, newModule];
    this.saveModules(modules);
    return this.getById(newModule.id) as Observable<Module>;
  }

  /**
   * Met à jour un module existant
   */
  update(id: string, formData: Partial<ModuleFormData>): Observable<Module | undefined> {
    const modules = this.modulesSubject.value.map(module =>
      module.id === id ? { ...module, ...formData } : module
    );
    this.saveModules(modules);
    return this.getById(id);
  }

  /**
   * Supprime un module
   */
  delete(id: string): Observable<boolean> {
    const modules = this.modulesSubject.value.filter(m => m.id !== id);
    this.saveModules(modules);
    return new BehaviorSubject(true).asObservable();
  }

  /**
   * Ajoute un contrôle à un module
   */
  addControl(moduleId: string, control: any): void {
    const modules = this.modulesSubject.value.map(module => {
      if (module.id === moduleId) {
        return {
          ...module,
          controls: [...module.controls, control]
        };
      }
      return module;
    });
    this.saveModules(modules);
  }

  /**
   * Met à jour un contrôle dans un module
   */
  updateControl(moduleId: string, controlId: string, updatedControl: any): void {
    const modules = this.modulesSubject.value.map(module => {
      if (module.id === moduleId) {
        return {
          ...module,
          controls: module.controls.map(control =>
            control.id === controlId ? { ...control, ...updatedControl } : control
          )
        };
      }
      return module;
    });
    this.saveModules(modules);
  }

  /**
   * Supprime un contrôle d'un module
   */
  deleteControl(moduleId: string, controlId: string): void {
    const modules = this.modulesSubject.value.map(module => {
      if (module.id === moduleId) {
        return {
          ...module,
          controls: module.controls.filter(control => control.id !== controlId)
        };
      }
      return module;
    });
    this.saveModules(modules);
  }

  /**
   * Calcule les statistiques d'un module
   */
  getModuleStats(moduleId: string): Observable<ModuleStats | undefined> {
    return this.getById(moduleId).pipe(
      map(module => {
        if (!module) return undefined;

        const totalGrades = module.controls.reduce((sum, control) => 
          sum + (control.grade * (control.coefficient || 1)), 0
        );
        const totalCoefficients = module.controls.reduce((sum, control) => 
          sum + (control.coefficient || 1), 0
        );
        const average = totalCoefficients > 0 ? totalGrades / totalCoefficients : 0;

        return {
          moduleId: module.id,
          moduleName: module.title,
          average: Math.round(average * 100) / 100,
          controlsCount: module.controls.length,
          passed: average >= 10
        };
      })
    );
  }

  /**
   * Charge les modules depuis le localStorage
   */
  private loadModules(): void {
    const modules = this.storageService.getItem<Module[]>(this.STORAGE_KEY) || [];
    this.modulesSubject.next(modules);
  }

  /**
   * Sauvegarde les modules dans le localStorage
   */
  private saveModules(modules: Module[]): void {
    this.storageService.setItem(this.STORAGE_KEY, modules);
    this.modulesSubject.next(modules);
  }

  /**
   * Génère un ID unique
   */
  private generateId(): string {
    return 'mod-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);
  }
}

