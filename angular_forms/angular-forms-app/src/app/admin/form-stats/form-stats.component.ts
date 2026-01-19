import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { FormService } from '../../services/form.service';
import { FormStats } from '../../models/form.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';

/**
 * Composant de statistiques des formulaires
 * Affiche des statistiques globales et par formulaire
 */
@Component({
  selector: 'app-form-stats',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  templateUrl: './form-stats.component.html',
  styleUrls: ['./form-stats.component.css']
})
export class FormStatsComponent implements OnInit, OnDestroy {
  stats: FormStats[] = [];
  totalForms = 0;
  totalResponses = 0;
  mostPopularForm?: FormStats;
  private destroy$ = new Subject<void>();

  constructor(
    private formService: FormService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStats();
    
    // Recharger les stats quand les formulaires changent
    this.formService.forms$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.loadStats());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge les statistiques
   */
  loadStats(): void {
    this.stats = this.formService.getFormStats()
      .sort((a, b) => b.responseCount - a.responseCount);
    
    this.totalForms = this.stats.length;
    this.totalResponses = this.stats.reduce((sum, stat) => sum + stat.responseCount, 0);
    this.mostPopularForm = this.stats.length > 0 ? this.stats[0] : undefined;
  }

  /**
   * Retourne au dashboard
   */
  goBack(): void {
    this.router.navigate(['/admin']);
  }

  /**
   * Navigue vers les réponses d'un formulaire
   */
  viewResponses(formId: string): void {
    this.router.navigate(['/admin/form', formId, 'responses']);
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

  /**
   * Calcule le pourcentage de réponses pour un formulaire
   */
  getResponsePercentage(responseCount: number): number {
    if (this.totalResponses === 0) return 0;
    return Math.round((responseCount / this.totalResponses) * 100);
  }
}

