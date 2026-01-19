import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Student } from '../models/student.model'; // Import the Student interface qui spécifie la structure des objets étudiants

@Component({
  selector: 'app-student-card', //C’est le nom de la balise HTML personnalisée que on utilisera pour afficher ce composant dans ton app. <app-student-card></app-student-card>
  standalone: true, //Cela signifie que ce composant est autonome et ne dépend pas d’un module Angular parent.ouvelle approche Angular (depuis v14)|| avant : @NgModule({ declarations: [StudentCardComponent], imports: [...], exports: [...] })
  imports: [NgFor,CommonModule, FormsModule], //Cela signifie que ce composant utilise NgFor et FormsModule.
  templateUrl: './student-card.html', //Cela signifie que le code HTML pour ce composant est stocké dans un fichier séparé appelé student-card.html.
  styleUrls: ['./student-card.css'] //Cela signifie que les styles CSS pour ce composant sont stockés dans un fichier séparé appelé student-card.css.
})

//Composant Angular StudentCard
export class StudentCard {
  student_list: Student[] = []; 
  new_student: Student = { imgSrc: '', name: '', matricule: 0, promotion: '' };

  //=> sycle de vie du composant
//1 - Initialisation ngOnInit() : C’est ici que tu peux initialiser des variables, faire des appels API pour récupérer des données, ou configurer des abonnements à des services.
//2 - Mise à jour ngOnChanges(): Si ton composant reçoit des entrées (inputs) ou des données dynamiques, tu peux gérer les changements ici.|| Si ton composant n’a pas de @Input, ce hook ne sera jamais appelé.
//3 - Destruction ngOnDestroy(): Appelé juste avant que le composant soit détruit, par exemple si l’utilisateur change de page ou que le composant est supprimé du DOM. C’est l’endroit idéal pour nettoyer les abonnements, annuler les timers, ou libérer des ressources.
  
  ngOnInit(): void {
    console.log('Component initialized');
    this.loadInitialData(); // Charger des données initiales
  }
  ngOnChanges(): void {
    console.log('Component changed');
  }
  ngOnDestroy(): void {
    console.log('Component destroyed');
  }

  //Charger des données initiales
  loadInitialData(): void {
    this.student_list = [
      {
        imgSrc: 'https://thumbs.dreamstime.com/b/male-student-working-desk-chinese-school-26363958.jpg',
        name: 'John Doe',
        matricule: 123456,
        promotion: 'premier année'
      },
      {
        imgSrc: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
        name: 'Jane Smith',
        matricule: 789012,
        promotion: 'deuxième année'
      }
    ];
    console.log('Initial data loaded:', this.student_list.length);
  }

  //Gérer la sélection d’image : car angular ne gère pas les fichiers directement
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.new_student.imgSrc = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  //Ajouter un étudiant
  addStudent(): void {
    if (this.new_student.name && this.new_student.matricule && this.new_student.promotion) {
      this.student_list.push({ ...this.new_student });
      console.log('Student added:', this.new_student);
      this.new_student = { imgSrc: '', name: '', matricule: 0, promotion: '' };
    } else {
      console.warn('Please fill in all required fields.');
    }
  }

  //Supprimer un étudiant
  deleteStudent(index: number): void {
    this.student_list.splice(index, 1);
    console.log(`Student at index ${index} deleted.`);
  }

  

  //Réinitialiser le formulaire !!! pas besoin de cette méthode car j ai utiliser le template driven form ngForm =>(ngSubmit)="addStudent()"
  resetForm(form: NgForm): void {
    form.resetForm();
  }
}
