import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, delay, map } from 'rxjs/operators';
import { Exam, Invigilator, Room } from '../models';

/**
 * Service de gestion des données d'examens
 * Utilise RxJS et BehaviorSubject pour gérer l'état des données
 * Simule la persistance des données en mémoire (frontend only)
 */
@Injectable({
  providedIn: 'root'
})
export class ExamDataService {
  // Données simulées initiales
  private initialExams: Exam[] = [
    {
      id: '1',
      module: 'Angular Avancé',
      date: new Date('2025-01-15'),
      startTime: '09:00',
      endTime: '11:00',
      roomId: 'R1',
      invigilatorIds: ['I1', 'I2'],
      studentCount: 45,
      description: 'Examen final sur les concepts avancés Angular'
    },
    {
      id: '2',
      module: 'TypeScript',
      date: new Date('2025-01-16'),
      startTime: '14:00',
      endTime: '16:00',
      roomId: 'R2',
      invigilatorIds: ['I3'],
      studentCount: 30,
      description: 'Examen sur TypeScript et programmation orientée objet'
    },
    {
      id: '3',
      module: 'RxJS',
      date: new Date('2025-01-18'),
      startTime: '10:00',
      endTime: '12:00',
      roomId: 'R3',
      invigilatorIds: ['I4', 'I5'],
      studentCount: 38,
      description: 'Programmation réactive avec RxJS'
    },
    {
      id: '4',
      module: 'NodeJS',
      date: new Date('2025-01-20'),
      startTime: '09:00',
      endTime: '11:30',
      roomId: 'R1',
      invigilatorIds: ['I1', 'I3'],
      studentCount: 42,
      description: 'Backend avec NodeJS et Express'
    },
    {
      id: '5',
      module: 'MongoDB',
      date: new Date('2025-01-22'),
      startTime: '14:00',
      endTime: '16:00',
      roomId: 'R4',
      invigilatorIds: ['I2'],
      studentCount: 35,
      description: 'Bases de données NoSQL avec MongoDB'
    },
    {
      id: '6',
      module: 'NestJS',
      date: new Date('2025-01-25'),
      startTime: '10:00',
      endTime: '12:30',
      roomId: 'R2',
      invigilatorIds: ['I4', 'I6'],
      studentCount: 40,
      description: 'Framework NestJS pour applications d\'entreprise'
    },
    {
      id: '7',
      module: 'React',
      date: new Date('2025-01-27'),
      startTime: '09:00',
      endTime: '11:00',
      roomId: 'R3',
      invigilatorIds: ['I5', 'I7'],
      studentCount: 50,
      description: 'Développement frontend avec React'
    },
    {
      id: '8',
      module: 'Docker',
      date: new Date('2025-01-29'),
      startTime: '14:00',
      endTime: '16:30',
      roomId: 'R5',
      invigilatorIds: ['I6', 'I8'],
      studentCount: 28,
      description: 'Containerisation avec Docker et orchestration'
    }
  ];

  private initialRooms: Room[] = [
    { id: 'R1', name: 'Salle A101', capacity: 50, building: 'A', floor: 1, hasProjector: true },
    { id: 'R2', name: 'Salle A102', capacity: 40, building: 'A', floor: 1, hasProjector: true },
    { id: 'R3', name: 'Salle B201', capacity: 60, building: 'B', floor: 2, hasProjector: true },
    { id: 'R4', name: 'Salle B202', capacity: 35, building: 'B', floor: 2, hasProjector: false },
    { id: 'R5', name: 'Amphi 300', capacity: 100, building: 'C', floor: 3, hasProjector: true },
    { id: 'R6', name: 'Salle C301', capacity: 45, building: 'C', floor: 3, hasProjector: true },
    { id: 'R7', name: 'Labo Info 1', capacity: 30, building: 'D', floor: 1, hasProjector: true },
    { id: 'R8', name: 'Labo Info 2', capacity: 30, building: 'D', floor: 1, hasProjector: true }
  ];

  private initialInvigilators: Invigilator[] = [
    { id: 'I1', firstName: 'Jean', lastName: 'Dupont', email: 'jean.dupont@univ.fr', department: 'Informatique', available: true },
    { id: 'I2', firstName: 'Marie', lastName: 'Martin', email: 'marie.martin@univ.fr', department: 'Informatique', available: true },
    { id: 'I3', firstName: 'Pierre', lastName: 'Bernard', email: 'pierre.bernard@univ.fr', department: 'Mathématiques', available: true },
    { id: 'I4', firstName: 'Sophie', lastName: 'Dubois', email: 'sophie.dubois@univ.fr', department: 'Informatique', available: true },
    { id: 'I5', firstName: 'Luc', lastName: 'Thomas', email: 'luc.thomas@univ.fr', department: 'Physique', available: false },
    { id: 'I6', firstName: 'Claire', lastName: 'Robert', email: 'claire.robert@univ.fr', department: 'Informatique', available: true },
    { id: 'I7', firstName: 'Marc', lastName: 'Petit', email: 'marc.petit@univ.fr', department: 'Informatique', available: true },
    { id: 'I8', firstName: 'Anne', lastName: 'Durand', email: 'anne.durand@univ.fr', department: 'Chimie', available: true }
  ];

  // BehaviorSubjects pour gérer l'état des données de manière réactive
  private examsSubject = new BehaviorSubject<Exam[]>(this.initialExams);
  private roomsSubject = new BehaviorSubject<Room[]>(this.initialRooms);
  private invigilatorsSubject = new BehaviorSubject<Invigilator[]>(this.initialInvigilators);

  // Flag pour simuler des erreurs occasionnelles
  private shouldSimulateError = false;

  constructor() {
    console.log('ExamDataService initialized with', this.initialExams.length, 'exams');
  }

  /**
   * Récupère tous les examens
   * Utilise RxJS pour retourner un Observable
   * Simule occasionnellement une erreur avec catchError
   */
  getExams(): Observable<Exam[]> {
    console.log('getExams() called');
    
    // Simulation d'erreur occasionnelle (1 fois sur 10)
    if (this.shouldSimulateError) {
      this.shouldSimulateError = false;
      return throwError(() => new Error('Erreur de chargement des examens')).pipe(
        catchError(error => {
          console.error('❌ Erreur simulée:', error.message);
          // Retourner un tableau vide en cas d'erreur
          return of([]);
        })
      );
    }

    // Retourne l'observable avec un délai pour simuler un appel réseau
    return this.examsSubject.asObservable().pipe(
      delay(300),
      catchError(error => {
        console.error('❌ Erreur lors de la récupération des examens:', error);
        return of([]);
      })
    );
  }

  /**
   * Récupère un examen par son ID
   * Utilise l'opérateur map de RxJS pour filtrer
   */
  getExamById(id: string): Observable<Exam | undefined> {
    console.log('getExamById() called with id:', id);
    return this.examsSubject.asObservable().pipe(
      map(exams => exams.find(exam => exam.id === id)),
      delay(200)
    );
  }

  /**
   * Crée un nouvel examen
   * Met à jour le BehaviorSubject de manière immutable
   */
  createExam(exam: Exam): Observable<Exam> {
    console.log('createExam() called:', exam);
    const currentExams = this.examsSubject.value;
    const newExam = { ...exam, id: this.generateId() };
    const updatedExams = [...currentExams, newExam];
    this.examsSubject.next(updatedExams);
    
    return of(newExam).pipe(delay(300));
  }

  /**
   * Met à jour un examen existant
   * Utilise map pour trouver et remplacer l'examen
   */
  updateExam(exam: Exam): Observable<Exam> {
    console.log('updateExam() called:', exam);
    const currentExams = this.examsSubject.value;
    const updatedExams = currentExams.map(e => e.id === exam.id ? exam : e);
    this.examsSubject.next(updatedExams);
    
    return of(exam).pipe(delay(300));
  }

  /**
   * Supprime un examen par son ID
   * Utilise filter pour retirer l'examen
   */
  deleteExam(id: string): Observable<boolean> {
    console.log('deleteExam() called with id:', id);
    const currentExams = this.examsSubject.value;
    const updatedExams = currentExams.filter(e => e.id !== id);
    this.examsSubject.next(updatedExams);
    
    return of(true).pipe(delay(300));
  }

  /**
   * Récupère toutes les salles
   */
  getRooms(): Observable<Room[]> {
    return this.roomsSubject.asObservable().pipe(delay(200));
  }

  /**
   * Récupère une salle par son ID
   */
  getRoomById(id: string): Observable<Room | undefined> {
    return this.roomsSubject.asObservable().pipe(
      map(rooms => rooms.find(room => room.id === id))
    );
  }

  /**
   * Récupère tous les surveillants
   */
  getInvigilators(): Observable<Invigilator[]> {
    return this.invigilatorsSubject.asObservable().pipe(delay(200));
  }

  /**
   * Récupère un surveillant par son ID
   */
  getInvigilatorById(id: string): Observable<Invigilator | undefined> {
    return this.invigilatorsSubject.asObservable().pipe(
      map(invigilators => invigilators.find(inv => inv.id === id))
    );
  }

  /**
   * Active la simulation d'erreur pour le prochain appel getExams()
   */
  enableErrorSimulation(): void {
    this.shouldSimulateError = true;
  }

  /**
   * Génère un ID unique simple
   */
  private generateId(): string {
    return 'exam_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}
