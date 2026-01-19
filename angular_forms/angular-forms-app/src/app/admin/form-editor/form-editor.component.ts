import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormService } from '../../services/form.service';
import { FieldType, FormField } from '../../models/field.model';
import { Form } from '../../models/form.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';

/**
 * Composant d'édition de formulaire
 * Permet à l'admin de modifier un formulaire existant
 */
@Component({
  selector: 'app-form-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, CardComponent],
  templateUrl: './form-editor.component.html',
  styleUrls: ['./form-editor.component.css']
})
export class FormEditorComponent implements OnInit {
  formGroup: FormGroup;
  fieldTypes = Object.values(FieldType);
  formId: string = '';
  currentForm?: Form;

  constructor(
    private fb: FormBuilder,
    private formService: FormService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.formGroup = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      fields: this.fb.array([])
    });
  }

  ngOnInit(): void {
    // Récupérer l'ID du formulaire depuis l'URL
    this.formId = this.route.snapshot.paramMap.get('id') || '';
    
    if (this.formId) {
      this.loadForm();
    } else {
      alert('ID de formulaire invalide');
      this.router.navigate(['/admin']);
    }
  }

  /**
   * Charge le formulaire à éditer
   */
  loadForm(): void {
    this.currentForm = this.formService.getFormById(this.formId);
    
    if (!this.currentForm) {
      alert('Formulaire introuvable');
      this.router.navigate(['/admin']);
      return;
    }

    // Remplir le formulaire avec les données existantes
    this.formGroup.patchValue({
      title: this.currentForm.title,
      description: this.currentForm.description || ''
    });

    // Ajouter les champs existants
    this.currentForm.fields
      .sort((a, b) => a.order - b.order)
      .forEach(field => {
        this.addFieldFromData(field);
      });
  }

  /**
   * Ajoute un champ à partir de données existantes
   */
  addFieldFromData(field: FormField): void {
    const options = field.options 
      ? field.options.map(opt => opt.label).join(', ')
      : '';

    const fieldGroup = this.fb.group({
      id: [field.id],
      label: [field.label, Validators.required],
      type: [field.type, Validators.required],
      placeholder: [field.placeholder || ''],
      required: [field.required],
      options: [options]
    });

    this.fields.push(fieldGroup);
  }

  get fields(): FormArray {
    return this.formGroup.get('fields') as FormArray;
  }

  addField(): void {
    const fieldGroup = this.fb.group({
      id: [`field-${Date.now()}-${this.fields.length}`],
      label: ['', Validators.required],
      type: [FieldType.TEXT, Validators.required],
      placeholder: [''],
      required: [false],
      options: ['']
    });

    this.fields.push(fieldGroup);
  }

  removeField(index: number): void {
    this.fields.removeAt(index);
  }

  moveFieldUp(index: number): void {
    if (index > 0) {
      const field = this.fields.at(index);
      this.fields.removeAt(index);
      this.fields.insert(index - 1, field);
    }
  }

  moveFieldDown(index: number): void {
    if (index < this.fields.length - 1) {
      const field = this.fields.at(index);
      this.fields.removeAt(index);
      this.fields.insert(index + 1, field);
    }
  }

  needsOptions(type: FieldType): boolean {
    return type === FieldType.SELECT || type === FieldType.RADIO;
  }

  /**
   * Sauvegarde les modifications
   */
  saveForm(): void {
    if (this.formGroup.invalid) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const formValue = this.formGroup.value;
    
    const fields: FormField[] = formValue.fields.map((field: any, index: number) => {
      const formField: FormField = {
        id: field.id || `field-${Date.now()}-${index}`,
        label: field.label,
        type: field.type,
        placeholder: field.placeholder || '',
        required: field.required,
        order: index
      };

      if (this.needsOptions(field.type) && field.options) {
        formField.options = field.options
          .split(',')
          .map((opt: string) => opt.trim())
          .filter((opt: string) => opt.length > 0)
          .map((opt: string) => ({ label: opt, value: opt }));
      }

      return formField;
    });

    this.formService.updateForm(this.formId, {
      title: formValue.title,
      description: formValue.description,
      fields
    });

    alert('Formulaire mis à jour avec succès !');
    this.router.navigate(['/admin']);
  }

  cancel(): void {
    if (confirm('Voulez-vous vraiment annuler ? Les modifications seront perdues.')) {
      this.router.navigate(['/admin']);
    }
  }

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

