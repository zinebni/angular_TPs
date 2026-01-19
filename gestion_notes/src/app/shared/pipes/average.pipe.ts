import { Pipe, PipeTransform } from '@angular/core';
import { Control } from '@models/control.model';

/**
 * Pipe pour calculer la moyenne d'un tableau de contrôles
 * Prend en compte les coefficients
 * Utilisation : {{ controls | average }}
 */
@Pipe({
  name: 'average',
  standalone: true
})
export class AveragePipe implements PipeTransform {
  transform(controls: Control[]): number {
    if (!controls || controls.length === 0) {
      return 0;
    }

    const totalGrades = controls.reduce((sum, control) => 
      sum + (control.grade * (control.coefficient || 1)), 0
    );
    
    const totalCoefficients = controls.reduce((sum, control) => 
      sum + (control.coefficient || 1), 0
    );

    const average = totalCoefficients > 0 ? totalGrades / totalCoefficients : 0;
    return Math.round(average * 100) / 100;
  }
}

/**
 * Pipe pour formater un nombre avec un nombre de décimales spécifique
 */
@Pipe({
  name: 'roundNumber',
  standalone: true
})
export class RoundNumberPipe implements PipeTransform {
  transform(value: number, decimals: number = 2): number {
    const multiplier = Math.pow(10, decimals);
    return Math.round(value * multiplier) / multiplier;
  }
}

