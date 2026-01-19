import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { SharedModule } from '@shared/shared.module';
import { Student, StudentReport } from '@models/student.model';
import { StudentService } from '@core/services/student.service';

/**
 * Composant de détails d'un étudiant
 * Affiche le bulletin complet avec toutes les notes et moyennes
 */
@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './student-detail.component.html',
  styleUrls: ['./student-detail.component.scss']
})
export class StudentDetailComponent implements OnInit {
  studentReport$!: Observable<StudentReport | undefined>;
  studentId!: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    this.studentReport$ = this.route.params.pipe(
      switchMap(params => {
        this.studentId = params['id'];
        return this.studentService.getStudentReport(this.studentId);
      })
    );
  }

  /**
   * Retourne à la liste des étudiants
   */
  goBack(): void {
    this.router.navigate(['/students']);
  }

  /**
   * Exporte le bulletin en JSON
   */
  exportToJson(report: StudentReport): void {
    const dataStr = JSON.stringify(report, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bulletin_${report.student.registrationNumber}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }
}

