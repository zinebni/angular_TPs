import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

/**
 * Directive pour surligner le meilleur étudiant
 * Ajoute une classe CSS et un style de fond doré
 * Utilisation : <tr [appHighlightBest]="isBest">
 */
@Directive({
  selector: '[appHighlightBest]',
  standalone: true
})
export class HighlightBestDirective implements OnInit {
  @Input() appHighlightBest: boolean = false;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    if (this.appHighlightBest) {
      this.highlight();
    }
  }

  private highlight(): void {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', '#fff9c4');
    this.renderer.setStyle(this.el.nativeElement, 'font-weight', 'bold');
    this.renderer.addClass(this.el.nativeElement, 'best-student');
  }
}

