import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BehaviorSubject, combineLatest, Observable, Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import { Exam } from '../../models/exam.model';
import { ExamDataService } from '../../services/exam-data.service';
import { ExamDatePipe } from '../../shared/pipes/exam-date.pipe';

/**
 * Composant de liste des examens avec filtrage dynamique RxJS
 * Démontre l'utilisation de:
 * - ngOnInit pour charger les données
 * - ngOnDestroy avec takeUntil pour nettoyer les abonnements
 * - combineLatest pour le filtrage réactif
 */
@Component({
  selector: 'app-exam-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ExamDatePipe],
  template: `
    <div class="exam-list-container">
      <h1>📋 Liste des Examens</h1>

      <!-- Filtres -->
      <div class="filters">
        <div class="filter-group">
          <label for="moduleFilter">Filtrer par module:</label>
          <input
            type="text"
            id="moduleFilter"
            [(ngModel)]="moduleFilter"
            (ngModelChange)="onModuleFilterChange($event)"
            placeholder="Entrez le nom du module..."
            class="filter-input"
          />
        </div>

        <div class="filter-group">
          <label for="sortOrder">Tri:</label>
          <select 
            id="sortOrder" 
            [(ngModel)]="sortOrder"
            (ngModelChange)="onSortChange($event)"
            class="filter-select">
            <option value="date-asc">Date (croissant)</option>
            <option value="date-desc">Date (décroissant)</option>
            <option value="module">Module (A-Z)</option>
          </select>
        </div>

        <button (click)="resetFilters()" class="btn-reset">Réinitialiser</button>
      </div>

      <!-- Indicateur de chargement -->
      @if (loading) {
        <div class="loading">Chargement des examens...</div>
      }

      <!-- Message d'erreur -->
      @if (error) {
        <div class="error">
          ⚠️ {{ error }}
          <button (click)="retryLoad()" class="btn-retry">Réessayer</button>
        </div>
      }

      <!-- Liste des examens filtrés -->
      @if (filteredExams$ | async; as exams) {
        @if (exams.length === 0) {
          <div class="no-exams">
            Aucun examen trouvé avec les critères actuels.
          </div>
        } @else {
          <div class="exam-grid">
            @for (exam of exams; track exam.id) {
              <div class="exam-card">
                <h3>{{ exam.module }}</h3>
                <div class="exam-info">
                  <p><strong>📅 Date:</strong> {{ exam.date | examDate }}</p>
                  <p><strong>🕐 Horaire:</strong> {{ exam.startTime }} - {{ exam.endTime }}</p>
                  <p><strong>🏫 Salle:</strong> {{ exam.roomId }}</p>
                  <p><strong>👥 Étudiants:</strong> {{ exam.studentCount }}</p>
                  <p><strong>👁️ Surveillants:</strong> {{ exam.invigilatorIds.length }}</p>
                  @if (exam.description) {
                    <p class="description">{{ exam.description }}</p>
                  }
                </div>
                <a [routerLink]="['/exams', exam.id]" class="btn-details">Détails →</a>
              </div>
            }
          </div>
        }
      }
    </div>
  `,
  styles: [`
    .exam-list-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    h1 {
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .filters {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 30px;
      align-items: flex-end;
    }

    .filter-group {
      flex: 1;
      min-width: 200px;
    }

    .filter-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #34495e;
    }

    .filter-input, .filter-select {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
    }

    .btn-reset {
      padding: 10px 20px;
      background: #95a5a6;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s;
    }

    .btn-reset:hover {
      background: #7f8c8d;
    }

    .loading {
      text-align: center;
      padding: 40px;
      font-size: 1.2em;
      color: #7f8c8d;
    }

    .error {
      background: #f8d7da;
      color: #721c24;
      padding: 15px;
      border-radius: 4px;
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .btn-retry {
      padding: 8px 16px;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .no-exams {
      text-align: center;
      padding: 40px;
      font-size: 1.2em;
      color: #7f8c8d;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .exam-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .exam-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .exam-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .exam-card h3 {
      color: #3498db;
      margin-bottom: 15px;
      font-size: 1.3em;
    }

    .exam-info p {
      margin: 8px 0;
      color: #34495e;
    }

    .description {
      font-style: italic;
      color: #7f8c8d;
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid #ecf0f1;
    }

    .btn-details {
      display: inline-block;
      margin-top: 15px;
      padding: 8px 16px;
      background: #3498db;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      transition: background 0.3s;
    }

    .btn-details:hover {
      background: #2980b9;
    }
  `]
})
export class ExamListComponent implements OnInit, OnDestroy {
  // BehaviorSubjects pour les critères de filtrage
  private moduleFilterSubject = new BehaviorSubject<string>('');
  private sortOrderSubject = new BehaviorSubject<string>('date-asc');
  
  // Subject pour gérer la désinscription
  private destroy$ = new Subject<void>();

  // Propriétés liées au template
  moduleFilter = '';
  sortOrder = 'date-asc';
  loading = false;
  error: string | null = null;

  // Observable des examens filtrés (utilise combineLatest) - Lazy initialization
  filteredExams$!: Observable<Exam[]>;

  constructor(private examDataService: ExamDataService) {}

  /**
   * Lifecycle Hook: ngOnInit
   * Initialise le chargement des données
   */
  ngOnInit(): void {
    console.log('ExamListComponent: ngOnInit called');
    
    // Initialiser l'observable de filtrage réactif avec combineLatest
    this.filteredExams$ = combineLatest([
      this.examDataService.getExams(),
      this.moduleFilterSubject.asObservable(),
      this.sortOrderSubject.asObservable()
    ]).pipe(
      map(([exams, moduleFilter, sortOrder]) => {
        let filtered = [...exams];

        // Filtrage par module
        if (moduleFilter.trim()) {
          filtered = filtered.filter(exam =>
            exam.module.toLowerCase().includes(moduleFilter.toLowerCase())
          );
        }

        // Tri
        switch (sortOrder) {
          case 'date-asc':
            filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
            break;
          case 'date-desc':
            filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            break;
          case 'module':
            filtered.sort((a, b) => a.module.localeCompare(b.module));
            break;
        }

        return filtered;
      })
    );
    
    this.loadExams();
  }

  /**
   * Lifecycle Hook: ngOnDestroy
   * Nettoie les abonnements RxJS
   */
  ngOnDestroy(): void {
    console.log('ExamListComponent: ngOnDestroy called - Cleaning up subscriptions');
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge les examens depuis le service
   */
  loadExams(): void {
    this.loading = true;
    this.error = null;
    
    this.examDataService.getExams()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.loading = false;
          console.log('Exams loaded successfully');
        },
        error: (err) => {
          this.loading = false;
          this.error = 'Erreur lors du chargement des examens';
          console.error('Error loading exams:', err);
        }
      });
  }

  /**
   * Gère le changement du filtre de module
   * Émet la nouvelle valeur via le BehaviorSubject
   */
  onModuleFilterChange(value: string): void {
    console.log('Module filter changed:', value);
    this.moduleFilterSubject.next(value);
  }

  /**
   * Gère le changement de l'ordre de tri
   */
  onSortChange(value: string): void {
    console.log('Sort order changed:', value);
    this.sortOrderSubject.next(value);
  }

  /**
   * Réinitialise tous les filtres
   */
  resetFilters(): void {
    this.moduleFilter = '';
    this.sortOrder = 'date-asc';
    this.moduleFilterSubject.next('');
    this.sortOrderSubject.next('date-asc');
  }

  /**
   * Réessaye de charger les examens
   */
  retryLoad(): void {
    this.loadExams();
  }
}
