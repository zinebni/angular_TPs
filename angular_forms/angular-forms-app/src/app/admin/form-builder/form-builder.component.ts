import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FieldType, FormField } from '../../models/field.model';
import { FormService } from '../../services/form.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';

/**
 * Composant de création de formulaire
 * Permet à l'admin de créer un nouveau formulaire avec des champs dynamiques
 */
@Component({
  selector: 'app-form-builder',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent,
    CardComponent
  ],
  templateUrl: './form-builder.component.html',
  styleUrls: ['./form-builder.component.css']
})
export class FormBuilderComponent {
  formGroup: FormGroup;
  fieldTypes = Object.values(FieldType);

  constructor(
    private fb: FormBuilder,
    private formService: FormService,
    private router: Router
  ) {
    // Initialisation du formulaire
    this.formGroup = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      fields: this.fb.array([])
    });
  }

  /**
   * Récupère le FormArray des champs
   */
  get fields(): FormArray {
    return this.formGroup.get('fields') as FormArray;
  }

  /**
   * Ajoute un nouveau champ au formulaire
   */
  addField(): void {
    const fieldGroup = this.fb.group({
      label: ['', Validators.required],
      type: [FieldType.TEXT, Validators.required],
      placeholder: [''],
      required: [false],
      options: [''] // Pour select/radio, format: "option1,option2,option3"
    });

    this.fields.push(fieldGroup);
  }

  /**
   * Supprime un champ du formulaire
   */
  removeField(index: number): void {
    this.fields.removeAt(index);
  }

  /**
   * Déplace un champ vers le haut
   */
  moveFieldUp(index: number): void {
    if (index > 0) {
      const field = this.fields.at(index);
      this.fields.removeAt(index);
      this.fields.insert(index - 1, field);
    }
  }

  /**
   * Déplace un champ vers le bas
   */
  moveFieldDown(index: number): void {
    if (index < this.fields.length - 1) {
      const field = this.fields.at(index);
      this.fields.removeAt(index);
      this.fields.insert(index + 1, field);
    }
  }

  /**
   * Vérifie si un champ nécessite des options (select, radio)
   */
  needsOptions(type: FieldType): boolean {
    return type === FieldType.SELECT || type === FieldType.RADIO;
  }

  /**
   * Sauvegarde le formulaire
   */
  saveForm(publish: boolean = false): void {
    if (this.formGroup.invalid) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const formValue = this.formGroup.value;
    
    // Transformer les champs en format FormField
    const fields: FormField[] = formValue.fields.map((field: any, index: number) => {
      const formField: FormField = {
        id: `field-${Date.now()}-${index}`,
        label: field.label,
        type: field.type,
        placeholder: field.placeholder || '',
        required: field.required,
        order: index
      };

      // Ajouter les options si nécessaire
      if (this.needsOptions(field.type) && field.options) {
        formField.options = field.options
          .split(',')
          .map((opt: string) => opt.trim())
          .filter((opt: string) => opt.length > 0)
          .map((opt: string) => ({ label: opt, value: opt }));
      }

      return formField;
    });

    // Créer le formulaire
    const newForm = this.formService.createForm({
      title: formValue.title,
      description: formValue.description,
      fields,
      published: publish
    });

    alert(`Formulaire "${newForm.title}" créé avec succès !`);
    this.router.navigate(['/admin']);
  }

  /**
   * Annule et retourne au dashboard
   */
  cancel(): void {
    if (confirm('Voulez-vous vraiment annuler ? Les modifications seront perdues.')) {
      this.router.navigate(['/admin']);
    }
  }

  /**
   * Obtient le label d'un type de champ
   */
  getFieldTypeLabel(type: FieldType): string {
    const labels: { [key in FieldType]: string } = {
      [FieldType.TEXT]: 'Texte',
      [FieldType.NUMBER]: 'Nombre',
      [FieldType.EMAIL]: 'Email',
      [FieldType.TEXTAREA]: 'Zone de texte',
      [FieldType.SELECT]: 'Liste déroulante',
      [FieldType.CHECKBOX]: 'Case à cocher',
      [FieldType.RADIO]: 'Boutons radio',
      [FieldType.DATE]: 'Date'
    };
    return labels[type];
  }
}

