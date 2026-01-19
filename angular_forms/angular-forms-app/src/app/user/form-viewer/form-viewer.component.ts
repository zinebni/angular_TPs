import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router'; //active route importation pour récupérer l'id du formulaire exemple: /form/:id
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormService } from '../../services/form.service';
import { Form } from '../../models/form.model';
import { FieldType, FormField } from '../../models/field.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';

/**
 * Composant de visualisation et remplissage de formulaire pour les utilisateurs
 * Permet aux utilisateurs de remplir et soumettre un formulaire publié
 */
@Component({
  selector: 'app-form-viewer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, CardComponent],
  templateUrl: './form-viewer.component.html',
  styleUrls: ['./form-viewer.component.css']
})
export class FormViewerComponent implements OnInit {
  form?: Form;
  formGroup?: FormGroup;
  formId: string = '';
  submitted = false;
  notFound = false;
  notPublished = false;
  FieldType = FieldType; // Exposer l'enum au template

  constructor(
    private fb: FormBuilder,
    private formService: FormService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.formId = this.route.snapshot.paramMap.get('id') || '';
    
    if (this.formId) {
      this.loadForm();
    } else {
      this.notFound = true;
    }
  }

  /**
   * Charge le formulaire et initialise le FormGroup
   */
  loadForm(): void {
    this.form = this.formService.getFormById(this.formId);
    
    if (!this.form) {
      this.notFound = true;
      return;
    }

    if (!this.form.published) {
      this.notPublished = true;
      return;
    }

    // Créer le FormGroup dynamiquement basé sur les champs
    this.buildFormGroup();
  }

  /**
   * Construit le FormGroup à partir des champs du formulaire
   */
  buildFormGroup(): void {
    if (!this.form) return;

    const group: any = {};

    this.form.fields
      .sort((a, b) => a.order - b.order)
      .forEach(field => {
        const validators = [];
        
        if (field.required) {
          validators.push(Validators.required);
        }

        if (field.type === FieldType.EMAIL) {
          validators.push(Validators.email);
        }

        if (field.validation) {
          if (field.validation.min !== undefined) {
            validators.push(Validators.min(field.validation.min));
          }
          if (field.validation.max !== undefined) {
            validators.push(Validators.max(field.validation.max));
          }
          if (field.validation.minLength !== undefined) {
            validators.push(Validators.minLength(field.validation.minLength));
          }
          if (field.validation.maxLength !== undefined) {
            validators.push(Validators.maxLength(field.validation.maxLength));
          }
        }

        // Valeur par défaut selon le type
        const defaultValue = field.type === FieldType.CHECKBOX ? false : '';
        group[field.id] = [defaultValue, validators];
      });

    this.formGroup = this.fb.group(group);
  }

  /**
   * Soumet le formulaire
   */
  submitForm(): void {
    if (!this.formGroup || !this.form) return;

    if (this.formGroup.invalid) {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.formGroup.controls).forEach(key => {
        this.formGroup!.get(key)?.markAsTouched();
      });
      return;
    }

    const answers = this.formGroup.value;
    const response = this.formService.submitResponse(this.formId, answers);

    if (response) {
      this.submitted = true;
      this.formGroup.reset();
    } else {
      alert('Erreur lors de la soumission du formulaire');
    }
  }

  /**
   * Vérifie si un champ a une erreur
   */
  hasError(fieldId: string): boolean {
    const control = this.formGroup?.get(fieldId);
    return !!(control && control.invalid && control.touched);
  }

  /**
   * Récupère le message d'erreur d'un champ
   */
  getErrorMessage(field: FormField): string {
    const control = this.formGroup?.get(field.id);
    
    if (!control || !control.errors) return '';

    if (control.errors['required']) {
      return 'Ce champ est obligatoire';
    }
    if (control.errors['email']) {
      return 'Veuillez entrer une adresse email valide';
    }
    if (control.errors['min']) {
      return `La valeur minimale est ${control.errors['min'].min}`;
    }
    if (control.errors['max']) {
      return `La valeur maximale est ${control.errors['max'].max}`;
    }
    if (control.errors['minlength']) {
      return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
    }
    if (control.errors['maxlength']) {
      return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
    }

    return 'Valeur invalide';
  }

  /**
   * Réinitialise le formulaire pour une nouvelle soumission
   */
  resetForm(): void {
    this.submitted = false;
    this.buildFormGroup();
  }
}

