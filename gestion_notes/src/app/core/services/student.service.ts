import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Student, StudentFormData, StudentStats, StudentReport } from '@models/student.model';
import { StorageService } from './storage.service';
import { ModuleService } from './module.service';

/**
 * Service de gestion des étudiants
 * CRUD complet avec sauvegarde dans LocalStorage
 */
@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly STORAGE_KEY = 'students';
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  public students$ = this.studentsSubject.asObservable();

  constructor(
    private storageService: StorageService,
    private moduleService: ModuleService
  ) {
    this.loadStudents();
  }

  /**
   * Récupère tous les étudiants
   */
  getAll(): Observable<Student[]> {
    return this.students$;
  }

  /**
   * Récupère un étudiant par son ID
   */
  getById(id: string): Observable<Student | undefined> {
    return this.students$.pipe(
      map(students => students.find(s => s.id === id))
    );
  }

  /**
   * Crée un nouveau étudiant
   */
  create(formData: StudentFormData): Observable<Student> {
    const newStudent: Student = {
      id: this.generateId(),
      ...formData,
      modules: []
    };

    const students = [...this.studentsSubject.value, newStudent];
    this.saveStudents(students);
    return this.getById(newStudent.id) as Observable<Student>;
  }

  /**
   * Met à jour un étudiant existant
   */
  update(id: string, formData: Partial<StudentFormData>): Observable<Student | undefined> {
    const students = this.studentsSubject.value.map(student =>
      student.id === id ? { ...student, ...formData } : student
    );
    this.saveStudents(students);
    return this.getById(id);
  }

  /**
   * Supprime un étudiant
   */
  delete(id: string): Observable<boolean> {
    const students = this.studentsSubject.value.filter(s => s.id !== id);
    this.saveStudents(students);
    return new BehaviorSubject(true).asObservable();
  }

  /**
   * Inscrit un étudiant à un module
   */
  enrollInModule(studentId: string, moduleId: string): void {
    this.moduleService.getById(moduleId).subscribe(module => {
      if (module) {
        const students = this.studentsSubject.value.map(student => {
          if (student.id === studentId) {
            const moduleExists = student.modules.some(m => m.id === moduleId);
            if (!moduleExists) {
              return {
                ...student,
                modules: [...student.modules, module]
              };
            }
          }
          return student;
        });
        this.saveStudents(students);
      }
    });
  }

  /**
   * Désinscrit un étudiant d'un module
   */
  unenrollFromModule(studentId: string, moduleId: string): void {
    const students = this.studentsSubject.value.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          modules: student.modules.filter(m => m.id !== moduleId)
        };
      }
      return student;
    });
    this.saveStudents(students);
  }

  /**
   * Calcule les statistiques d'un étudiant
   */
  getStudentStats(studentId: string): Observable<StudentStats | undefined> {
    return this.getById(studentId).pipe(
      map(student => {
        if (!student) return undefined;

        const moduleAverages = student.modules.map(module => {
          const totalGrades = module.controls.reduce((sum, control) => 
            sum + (control.grade * (control.coefficient || 1)), 0
          );
          const totalCoefficients = module.controls.reduce((sum, control) => 
            sum + (control.coefficient || 1), 0
          );
          return totalCoefficients > 0 ? totalGrades / totalCoefficients : 0;
        });

        const passedModules = moduleAverages.filter(avg => avg >= 10).length;
        const failedModules = moduleAverages.filter(avg => avg < 10).length;

        const totalWeightedAverage = student.modules.reduce((sum, module, index) => {
          return sum + (moduleAverages[index] * module.coefficient);
        }, 0);

        const totalCoefficients = student.modules.reduce((sum, module) => 
          sum + module.coefficient, 0
        );

        const generalAverage = totalCoefficients > 0 ? totalWeightedAverage / totalCoefficients : 0;

        return {
          studentId: student.id,
          studentName: student.name,
          generalAverage: Math.round(generalAverage * 100) / 100,
          totalModules: student.modules.length,
          passedModules,
          failedModules
        };
      })
    );
  }

  /**
   * Génère un bulletin complet pour un étudiant
   */
  getStudentReport(studentId: string): Observable<StudentReport | undefined> {
    return this.getById(studentId).pipe(
      map(student => {
        if (!student) return undefined;

        const moduleAverages = student.modules.map(module => {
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
            moduleCode: module.code,
            average: Math.round(average * 100) / 100,
            coefficient: module.coefficient,
            passed: average >= 10
          };
        });

        // Calcul de la moyenne générale
        const totalWeightedAverage = moduleAverages.reduce((sum, ma) => 
          sum + (ma.average * ma.coefficient), 0
        );
        const totalCoefficients = moduleAverages.reduce((sum, ma) => 
          sum + ma.coefficient, 0
        );
        const generalAverage = totalCoefficients > 0 ? totalWeightedAverage / totalCoefficients : 0;

        const stats: StudentStats = {
          studentId: student.id,
          studentName: student.name,
          generalAverage: Math.round(generalAverage * 100) / 100,
          totalModules: student.modules.length,
          passedModules: moduleAverages.filter(ma => ma.passed).length,
          failedModules: moduleAverages.filter(ma => !ma.passed).length
        };

        return {
          student,
          stats,
          moduleAverages
        };
      })
    );
  }

  /**
   * Charge les étudiants depuis le localStorage
   */
  private loadStudents(): void {
    const students = this.storageService.getItem<Student[]>(this.STORAGE_KEY) || [];
    this.studentsSubject.next(students);
  }

  /**
   * Sauvegarde les étudiants dans le localStorage
   */
  private saveStudents(students: Student[]): void {
    this.storageService.setItem(this.STORAGE_KEY, students);
    this.studentsSubject.next(students);
  }

  /**
   * Génère un ID unique
   */
  private generateId(): string {
    return 'std-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);
  }
}

