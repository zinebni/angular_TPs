import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Composant carte réutilisable
 * Conteneur avec ombre et bordures arrondies
 */
@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cardClasses">
      <div *ngIf="title" class="border-b border-gray-200 px-6 py-4">
        <h3 class="text-lg font-semibold text-gray-800">{{ title }}</h3>
        <p *ngIf="subtitle" class="text-sm text-gray-600 mt-1">{{ subtitle }}</p>
      </div>
      <div [class]="contentClasses">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: []
})
export class CardComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() padding = true;
  @Input() hover = false;

  /**
   * Classes CSS de la carte
   */
  get cardClasses(): string {
    const baseClasses = 'bg-white rounded-lg shadow-md';
    const hoverClass = this.hover ? 'hover:shadow-lg transition-shadow duration-200' : '';
    return `${baseClasses} ${hoverClass}`;
  }

  /**
   * Classes CSS du contenu
   */
  get contentClasses(): string {
    return this.padding ? 'p-6' : '';
  }
}

