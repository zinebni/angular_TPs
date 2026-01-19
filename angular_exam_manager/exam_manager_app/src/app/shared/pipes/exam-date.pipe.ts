import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe personnalisé pour formater les dates
 */
@Pipe({
  name: 'examDate',
  standalone: true
})
export class ExamDatePipe implements PipeTransform {
  transform(value: Date | string): string {
    const date = typeof value === 'string' ? new Date(value) : value;
    
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    
    return date.toLocaleDateString('fr-FR', options);
  }
}
