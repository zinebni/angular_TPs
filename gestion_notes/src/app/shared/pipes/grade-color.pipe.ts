import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe pour déterminer la couleur d'une note
 * Rouge si < 10, vert si >= 10
 * Utilisation : {{ grade | gradeColor }}
 */
@Pipe({
  name: 'gradeColor',
  standalone: true
})
export class GradeColorPipe implements PipeTransform {
  transform(grade: number): string {
    if (grade >= 10) {
      return 'green';
    } else if (grade >= 8) {
      return 'orange';
    } else {
      return 'red';
    }
  }
}

/**
 * Pipe pour obtenir le statut textuel d'une note
 */
@Pipe({
  name: 'gradeStatus',
  standalone: true
})
export class GradeStatusPipe implements PipeTransform {
  transform(grade: number): string {
    if (grade >= 16) {
      return 'Très bien';
    } else if (grade >= 14) {
      return 'Bien';
    } else if (grade >= 12) {
      return 'Assez bien';
    } else if (grade >= 10) {
      return 'Passable';
    } else {
      return 'Insuffisant';
    }
  }
}

