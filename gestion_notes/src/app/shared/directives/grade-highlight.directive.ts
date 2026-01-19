import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

/**
 * Directive pour colorer automatiquement une note
 * Rouge si < 10, orange si < 12, vert sinon
 * Utilisation : <span [appGradeHighlight]="grade">{{ grade }}</span>
 */
@Directive({
  selector: '[appGradeHighlight]',
  standalone: true
})
export class GradeHighlightDirective implements OnInit {
  @Input() appGradeHighlight: number = 0;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.applyColor();
  }

  private applyColor(): void {
    let color: string;
    let backgroundColor: string;

    if (this.appGradeHighlight >= 16) {
      color = '#1b5e20'; // Vert foncé
      backgroundColor = '#c8e6c9'; // Vert clair
    } else if (this.appGradeHighlight >= 14) {
      color = '#2e7d32'; // Vert
      backgroundColor = '#dcedc8';
    } else if (this.appGradeHighlight >= 12) {
      color = '#558b2f'; // Vert-jaune
      backgroundColor = '#f0f4c3';
    } else if (this.appGradeHighlight >= 10) {
      color = '#f57f17'; // Jaune-orange
      backgroundColor = '#fff9c4';
    } else if (this.appGradeHighlight >= 8) {
      color = '#e65100'; // Orange
      backgroundColor = '#ffe0b2';
    } else {
      color = '#b71c1c'; // Rouge
      backgroundColor = '#ffcdd2';
    }

    this.renderer.setStyle(this.el.nativeElement, 'color', color);
    this.renderer.setStyle(this.el.nativeElement, 'background-color', backgroundColor);
    this.renderer.setStyle(this.el.nativeElement, 'padding', '4px 8px');
    this.renderer.setStyle(this.el.nativeElement, 'border-radius', '4px');
    this.renderer.setStyle(this.el.nativeElement, 'font-weight', '600');
    this.renderer.setStyle(this.el.nativeElement, 'display', 'inline-block');
  }
}

