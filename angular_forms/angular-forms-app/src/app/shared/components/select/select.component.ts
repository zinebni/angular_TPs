import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  label: string;
  value: any;
}

/**
 * Composant select réutilisable
 * Compatible avec les Reactive Forms
 */
@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true
    }
  ],
  template: `
    <div class="w-full">
      <label *ngIf="label" [for]="id" class="block text-sm font-medium text-gray-700 mb-1">
        {{ label }}
        <span *ngIf="required" class="text-red-500">*</span>
      </label>
      <select
        [id]="id"
        [disabled]="disabled"
        [class]="selectClasses"
        [value]="value"
        (change)="onChange($event)"
        (blur)="onTouched()"
      >
        <option value="" disabled selected>{{ placeholder }}</option>
        <option *ngFor="let option of options" [value]="option.value">
          {{ option.label }}
        </option>
      </select>
      <p *ngIf="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
    </div>
  `,
  styles: []
})
export class SelectComponent implements ControlValueAccessor {
  @Input() id = `select-${Math.random().toString(36).substr(2, 9)}`;
  @Input() label?: string;
  @Input() options: SelectOption[] = [];
  @Input() placeholder = 'Sélectionnez une option';
  @Input() required = false;
  @Input() disabled = false;
  @Input() error?: string;

  value = '';
  private onChangeFn: any = () => {};
  onTouched: any = () => {};

  /**
   * Classes CSS du select
   */
  get selectClasses(): string {
    const baseClasses = 'w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors';
    const errorClasses = this.error 
      ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
      : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500';
    const disabledClass = this.disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white';
    
    return `${baseClasses} ${errorClasses} ${disabledClass}`;
  }

  /**
   * Gère le changement de valeur
   */
  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.value = target.value;
    this.onChangeFn(this.value);
  }

  // Implémentation de ControlValueAccessor
  writeValue(value: any): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}

