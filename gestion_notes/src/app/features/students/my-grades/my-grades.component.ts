import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { SharedModule } from '@shared/shared.module';
import { StudentReport } from '@models/student.model';
import { StudentService } from '@core/services/student.service';
import { AuthService } from '@core/services/auth.service';

/**
 * Composant pour qu'un étudiant consulte ses propres notes
 * Accessible uniquement aux utilisateurs avec le rôle STUDENT
 */
@Component({
  selector: 'app-my-grades',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './my-grades.component.html',
  styleUrls: ['./my-grades.component.scss']
})
export class MyGradesComponent implements OnInit {
  studentReport$!: Observable<StudentReport | undefined>;

  constructor(
    private authService: AuthService,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    
    if (currentUser?.studentId) {
      this.studentReport$ = this.studentService.getStudentReport(currentUser.studentId);
    } else {
      this.studentReport$ = of(undefined);
    }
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
    link.download = `mes_notes_${report.student.registrationNumber}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }
}

