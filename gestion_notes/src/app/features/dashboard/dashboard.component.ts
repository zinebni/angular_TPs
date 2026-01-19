import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable, combineLatest, map } from 'rxjs';
import { SharedModule } from '@shared/shared.module';
import { AuthService } from '@core/services/auth.service';
import { StudentService } from '@core/services/student.service';
import { ModuleService } from '@core/services/module.service';
import { ControlService } from '@core/services/control.service';
import { UserRole } from '@models/user.model';

/**
 * Composant Dashboard
 * Affiche des statistiques différentes selon le rôle (admin ou étudiant)
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser$ = this.authService.currentUser$;
  UserRole = UserRole;

  // Statistiques pour admin
  adminStats$!: Observable<{
    totalStudents: number;
    totalModules: number;
    totalControls: number;
    averageGeneral: number;
  }>;

  // Statistiques pour étudiant
  studentStats$!: Observable<any>;

  constructor(
    private authService: AuthService,
    private studentService: StudentService,
    private moduleService: ModuleService,
    private controlService: ControlService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAdminStats();
    this.loadStudentStats();
  }

  /**
   * Charge les statistiques pour l'admin
   */
  private loadAdminStats(): void {
    this.adminStats$ = combineLatest([
      this.studentService.getAll(),
      this.moduleService.getAll(),
      this.controlService.getAll()
    ]).pipe(
      map(([students, modules, controls]) => {
        // Calcul de la moyenne générale de tous les étudiants
        let totalAverage = 0;
        let count = 0;

        students.forEach(student => {
          const moduleAverages = student.modules.map(module => {
            const totalGrades = module.controls.reduce((sum, control) => 
              sum + (control.grade * (control.coefficient || 1)), 0
            );
            const totalCoefficients = module.controls.reduce((sum, control) => 
              sum + (control.coefficient || 1), 0
            );
            return totalCoefficients > 0 ? totalGrades / totalCoefficients : 0;
          });

          const totalWeightedAverage = student.modules.reduce((sum, module, index) => {
            return sum + (moduleAverages[index] * module.coefficient);
          }, 0);

          const totalCoefficients = student.modules.reduce((sum, module) => 
            sum + module.coefficient, 0
          );

          if (totalCoefficients > 0) {
            totalAverage += totalWeightedAverage / totalCoefficients;
            count++;
          }
        });

        return {
          totalStudents: students.length,
          totalModules: modules.length,
          totalControls: controls.length,
          averageGeneral: count > 0 ? Math.round((totalAverage / count) * 100) / 100 : 0
        };
      })
    );
  }

  /**
   * Charge les statistiques pour l'étudiant
   */
  private loadStudentStats(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser?.studentId) {
      this.studentStats$ = this.studentService.getStudentStats(currentUser.studentId);
    }
  }

  /**
   * Navigation vers une section
   */
  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}

