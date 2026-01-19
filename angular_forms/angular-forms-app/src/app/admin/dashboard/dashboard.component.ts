import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { FormService } from '../../services/form.service';
import { Form } from '../../models/form.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';

/**
 * Composant Dashboard Admin
 * Affiche la liste de tous les formulaires avec leurs statistiques
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, CardComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  forms: Form[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private formService: FormService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // S'abonner aux changements de formulaires
    this.formService.forms$
      .pipe(takeUntil(this.destroy$))
      .subscribe(forms => {
        this.forms = forms.sort((a, b) => 
          b.createdAt.getTime() - a.createdAt.getTime()
        );
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Navigue vers la création d'un nouveau formulaire
   */
  createNewForm(): void {
    this.router.navigate(['/admin/form/new']);
  }

  /**
   * Navigue vers l'édition d'un formulaire
   */
  editForm(formId: string): void {
    this.router.navigate(['/admin/form', formId, 'edit']);
  }

  /**
   * Navigue vers les réponses d'un formulaire
   */
  viewResponses(formId: string): void {
    this.router.navigate(['/admin/form', formId, 'responses']);
  }

  /**
   * Navigue vers les statistiques
   */
  viewStats(): void {
    this.router.navigate(['/admin/stats']);
  }

  /**
   * Supprime un formulaire après confirmation
   */
  deleteForm(formId: string, formTitle: string): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le formulaire "${formTitle}" ?`)) {
      this.formService.deleteForm(formId);
    }
  }

  /**
   * Bascule le statut de publication d'un formulaire
   */
  togglePublish(formId: string): void {
    this.formService.togglePublish(formId);
  }

  /**
   * Copie l'URL publique du formulaire dans le presse-papiers
   */
  copyFormUrl(formId: string): void {
    const url = `${window.location.origin}/form/${formId}`;
    navigator.clipboard.writeText(url).then(() => {
      alert('URL copiée dans le presse-papiers !');
    });
  }

  /**
   * Formate une date en chaîne lisible
   */
  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}

