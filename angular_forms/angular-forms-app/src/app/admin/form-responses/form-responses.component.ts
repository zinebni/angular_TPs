import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormService } from '../../services/form.service';
import { Form, FormResponse } from '../../models/form.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';

/**
 * Composant d'affichage des réponses d'un formulaire
 * Permet à l'admin de consulter toutes les réponses soumises
 */
@Component({
  selector: 'app-form-responses',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  templateUrl: './form-responses.component.html',
  styleUrls: ['./form-responses.component.css']
})
export class FormResponsesComponent implements OnInit {
  form?: Form;
  responses: FormResponse[] = [];
  formId: string = '';

  constructor(
    private formService: FormService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formId = this.route.snapshot.paramMap.get('id') || '';
    
    if (this.formId) {
      this.loadFormAndResponses();
    } else {
      alert('ID de formulaire invalide');
      this.router.navigate(['/admin']);
    }
  }

  /**
   * Charge le formulaire et ses réponses
   */
  loadFormAndResponses(): void {
    this.form = this.formService.getFormById(this.formId);
    
    if (!this.form) {
      alert('Formulaire introuvable');
      this.router.navigate(['/admin']);
      return;
    }

    this.responses = this.formService.getResponsesByFormId(this.formId)
      .sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());
  }

  /**
   * Retourne au dashboard
   */
  goBack(): void {
    this.router.navigate(['/admin']);
  }

  /**
   * Récupère le label d'un champ par son ID
   */
  getFieldLabel(fieldId: string): string {
    const field = this.form?.fields.find(f => f.id === fieldId);
    return field?.label || fieldId;
  }

  /**
   * Formate une date en chaîne lisible
   */
  formatDate(date: Date): string {
    return new Date(date).toLocaleString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /**
   * Exporte les réponses en CSV
   */
  exportToCSV(): void {
    if (!this.form || this.responses.length === 0) {
      alert('Aucune réponse à exporter');
      return;
    }

    // En-têtes CSV
    const headers = ['ID', 'Date de soumission', ...this.form.fields.map(f => f.label)];
    
    // Lignes de données
    const rows = this.responses.map(response => {
      const row = [
        response.id,
        this.formatDate(response.submittedAt),
        ...this.form!.fields.map(field => {
          const value = response.answers[field.id];
          return typeof value === 'object' ? JSON.stringify(value) : value || '';
        })
      ];
      return row;
    });

    // Créer le contenu CSV
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    // Télécharger le fichier
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `reponses-${this.form.title}-${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

