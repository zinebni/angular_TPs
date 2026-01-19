import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-distance-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="input-group">
      <label for="maxDistance">Max Distance (km)</label>
      <div style="display:flex; gap:8px; align-items:center;">
        <input id="maxDistance" type="range" min="1" max="20000" [value]="value" (input)="onInput($any($event.target).value)" />
        <input type="number" class="input" [value]="value" (input)="onInput($any($event.target).value)" style="width:100px" />
      </div>
    </div>
  `,
  
  styleUrls: ['distance-filter.component.css']
})
export class DistanceFilterComponent {
  //input envoyer de composant parent "app.component.ts"
  @Input() value = 5000;
  @Output() maxDistanceChange = new EventEmitter<number>();

  onInput(v: string | number) {
    const n = Number(v) || 0;
    this.value = n;
    this.maxDistanceChange.emit(n);
  }
}

/*
  Notes:
  - Dumb slider + number input paired component. Emits numeric values.
  - Uses simple inputs to keep it framework-agnostic and accessible.
*/
