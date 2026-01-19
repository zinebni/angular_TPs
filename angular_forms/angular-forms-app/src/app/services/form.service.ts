import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Form, FormResponse, FormStats } from '../models/form.model';
import { StorageService } from './storage.service';

/**
 * Service de gestion des formulaires
 * Gère la création, modification, suppression et récupération des formulaires
 * Utilise RxJS BehaviorSubject pour la réactivité
 */
@Injectable({
  providedIn: 'root'
})
export class FormService {
  
  // Clés de stockage
  private readonly FORMS_KEY = 'dynamic_forms';
  private readonly RESPONSES_KEY = 'form_responses';

  // BehaviorSubjects pour la réactivité
  private formsSubject = new BehaviorSubject<Form[]>([]);
  private responsesSubject = new BehaviorSubject<FormResponse[]>([]);

  // Observables publics
  public forms$: Observable<Form[]> = this.formsSubject.asObservable();
  public responses$: Observable<FormResponse[]> = this.responsesSubject.asObservable();

  constructor(private storageService: StorageService) {
    this.loadForms();
    this.loadResponses();
  }

  /**
   * Charge tous les formulaires depuis le localStorage
   */
  private loadForms(): void {
    const forms = this.storageService.get<Form[]>(this.FORMS_KEY) || [];
    // Convertir les dates string en objets Date
    const parsedForms = forms.map(form => ({
      ...form,
      createdAt: new Date(form.createdAt),
      updatedAt: new Date(form.updatedAt)
    }));
    this.formsSubject.next(parsedForms);
  }

  /**
   * Charge toutes les réponses depuis le localStorage
   */
  private loadResponses(): void {
    const responses = this.storageService.get<FormResponse[]>(this.RESPONSES_KEY) || [];
    // Convertir les dates string en objets Date
    const parsedResponses = responses.map(response => ({
      ...response,
      submittedAt: new Date(response.submittedAt)
    }));
    this.responsesSubject.next(parsedResponses);
  }

  /**
   * Sauvegarde les formulaires dans le localStorage
   */
  private saveForms(forms: Form[]): void {
    this.storageService.set(this.FORMS_KEY, forms);
    this.formsSubject.next(forms);
  }

  /**
   * Sauvegarde les réponses dans le localStorage
   */
  private saveResponses(responses: FormResponse[]): void {
    this.storageService.set(this.RESPONSES_KEY, responses);
    this.responsesSubject.next(responses);
  }

  /**
   * Récupère tous les formulaires
   */
  getAllForms(): Form[] {
    return this.formsSubject.value;
  }

  /**
   * Récupère un formulaire par son ID
   */
  getFormById(id: string): Form | undefined {
    return this.formsSubject.value.find(form => form.id === id);
  }

  /**
   * Crée un nouveau formulaire
   */
  createForm(form: Omit<Form, 'id' | 'createdAt' | 'updatedAt' | 'responseCount'>): Form {
    const newForm: Form = {
      ...form,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
      responseCount: 0
    };

    const forms = [...this.formsSubject.value, newForm];
    this.saveForms(forms);
    return newForm;
  }

  /**
   * Met à jour un formulaire existant
   */
  updateForm(id: string, updates: Partial<Form>): Form | null {
    const forms = this.formsSubject.value;
    const index = forms.findIndex(form => form.id === id);
    
    if (index === -1) {
      return null;
    }

    const updatedForm: Form = {
      ...forms[index],
      ...updates,
      id: forms[index].id, // Préserver l'ID
      createdAt: forms[index].createdAt, // Préserver la date de création
      updatedAt: new Date()
    };

    forms[index] = updatedForm;
    this.saveForms([...forms]);
    return updatedForm;
  }

  /**
   * Supprime un formulaire
   */
  deleteForm(id: string): boolean {
    const forms = this.formsSubject.value.filter(form => form.id !== id);
    
    if (forms.length === this.formsSubject.value.length) {
      return false; // Aucun formulaire supprimé
    }

    // Supprimer aussi les réponses associées
    const responses = this.responsesSubject.value.filter(response => response.formId !== id);
    this.saveResponses(responses);
    
    this.saveForms(forms);
    return true;
  }

  /**
   * Publie ou dépublie un formulaire
   */
  togglePublish(id: string): Form | null {
    const form = this.getFormById(id);
    if (!form) {
      return null;
    }
    return this.updateForm(id, { published: !form.published });
  }

  /**
   * Soumet une réponse à un formulaire
   */
  submitResponse(formId: string, answers: { [fieldId: string]: any }): FormResponse | null {
    const form = this.getFormById(formId);
    
    if (!form || !form.published) {
      return null;
    }

    const response: FormResponse = {
      id: this.generateId(),
      formId,
      answers,
      submittedAt: new Date()
    };

    const responses = [...this.responsesSubject.value, response];
    this.saveResponses(responses);

    // Mettre à jour le compteur de réponses
    this.updateForm(formId, { 
      responseCount: (form.responseCount || 0) + 1 
    });

    return response;
  }

  /**
   * Récupère toutes les réponses d'un formulaire
   */
  getResponsesByFormId(formId: string): FormResponse[] {
    return this.responsesSubject.value.filter(response => response.formId === formId);
  }

  /**
   * Récupère les statistiques de tous les formulaires
   */
  getFormStats(): FormStats[] {
    const forms = this.formsSubject.value;
    const responses = this.responsesSubject.value;

    return forms.map(form => {
      const formResponses = responses.filter(r => r.formId === form.id);
      const lastResponse = formResponses.length > 0 
        ? new Date(Math.max(...formResponses.map(r => r.submittedAt.getTime())))
        : undefined;

      return {
        formId: form.id,
        formTitle: form.title,
        responseCount: formResponses.length,
        createdAt: form.createdAt,
        lastResponseAt: lastResponse
      };
    });
  }

  /**
   * Génère un ID unique
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

