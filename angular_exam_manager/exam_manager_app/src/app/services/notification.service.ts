import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Notification, NotificationType } from '../models';

/**
 * Service de gestion des notifications
 * Utilise un Subject pour diffuser les messages aux composants abonnés
 */
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  // Subject pour émettre les notifications
  private notificationSubject = new Subject<Notification>();
  
  // Observable public des notifications
  public notifications$: Observable<Notification> = this.notificationSubject.asObservable();

  constructor() {
    console.log('NotificationService initialized');
  }

  /**
   * Affiche une notification de succès
   */
  success(message: string): void {
    this.showNotification(NotificationType.SUCCESS, message);
  }

  /**
   * Affiche une notification d'erreur
   */
  error(message: string): void {
    this.showNotification(NotificationType.ERROR, message);
  }

  /**
   * Affiche une notification d'information
   */
  info(message: string): void {
    this.showNotification(NotificationType.INFO, message);
  }

  /**
   * Affiche une notification d'avertissement
   */
  warning(message: string): void {
    this.showNotification(NotificationType.WARNING, message);
  }

  /**
   * Émet une notification via le Subject
   */
  private showNotification(type: NotificationType, message: string): void {
    const notification: Notification = {
      id: this.generateNotificationId(),
      type,
      message,
      timestamp: new Date()
    };

    console.log(`📢 Notification [${type}]:`, message);
    this.notificationSubject.next(notification);
  }

  /**
   * Génère un ID unique pour la notification
   */
  private generateNotificationId(): string {
    return 'notif_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}
