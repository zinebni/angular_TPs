import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Student } from '@models/student.model';

export interface StudentFormDialogData {
  mode: 'create' | 'edit';
  student?: Student;
}

/**
 * Composant de dialogue pour créer ou modifier un étudiant
 * Utilise ReactiveFormsModule pour la validation
 */
@Component({
  selector: 'app-student-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './student-form-dialog.component.html',
  styleUrls: ['./student-form-dialog.component.scss']
})
export class StudentFormDialogComponent implements OnInit {
  studentForm!: FormGroup;
  isEditMode: boolean;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<StudentFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: StudentFormDialogData
  ) {
    this.isEditMode = data.mode === 'edit';
  }

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * Initialise le formulaire avec ou sans données existantes
   */
  private initForm(): void {
    this.studentForm = this.fb.group({
      name: [
        this.data.student?.name || '',
        [Validators.required, Validators.minLength(3)]
      ],
      email: [
        this.data.student?.email || '',
        [Validators.required, Validators.email]
      ],
      registrationNumber: [
        this.data.student?.registrationNumber || '',
        [Validators.required, Validators.pattern(/^[A-Z0-9]+$/)]
      ],
      avatar: [this.data.student?.avatar || '']
    });
  }

  /**
   * Soumet le formulaire
   */
  onSubmit(): void {
    if (this.studentForm.valid) {
      this.dialogRef.close(this.studentForm.value);
    }
  }

  /**
   * Annule et ferme le dialogue
   */
  onCancel(): void {
    this.dialogRef.close();
  }

  /**
   * Récupère le message d'erreur pour un champ
   */
  getErrorMessage(fieldName: string): string {
    const field = this.studentForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }
    
    if (field?.hasError('email')) {
      return 'Email invalide';
    }
    
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Minimum ${minLength} caractères requis`;
    }
    
    if (field?.hasError('pattern')) {
      return 'Format invalide (lettres majuscules et chiffres uniquement)';
    }
    
    return '';
  }
}

