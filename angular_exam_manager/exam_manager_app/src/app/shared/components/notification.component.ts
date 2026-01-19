import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Notification, NotificationType } from '../../models';
import { NotificationService } from '../../services/notification.service';

/**
 * Composant pour afficher les notifications
 * Utilise ngOnInit pour s'abonner aux notifications
 * Utilise ngOnDestroy avec takeUntil pour nettoyer les abonnements RxJS
 */
@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notification-container">
      @for (notification of notifications; track notification.id) {
        <div 
          class="notification"
          [ngClass]="'notification-' + notification.type"
          (click)="removeNotification(notification.id)">
          <span class="notification-icon">{{ getIcon(notification.type) }}</span>
          <span class="notification-message">{{ notification.message }}</span>
          <span class="notification-close">×</span>
        </div>
      }
    </div>
  `,
  styles: [`
    .notification-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1000;
      max-width: 400px;
    }

    .notification {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      margin-bottom: 10px;
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      cursor: pointer;
      animation: slideIn 0.3s ease-out;
      transition: opacity 0.3s;
    }

    .notification:hover {
      opacity: 0.9;
    }

    .notification-success {
      background-color: #d4edda;
      color: #155724;
      border-left: 4px solid #28a745;
    }

    .notification-error {
      background-color: #f8d7da;
      color: #721c24;
      border-left: 4px solid #dc3545;
    }

    .notification-info {
      background-color: #d1ecf1;
      color: #0c5460;
      border-left: 4px solid #17a2b8;
    }

    .notification-warning {
      background-color: #fff3cd;
      color: #856404;
      border-left: 4px solid #ffc107;
    }

    .notification-icon {
      font-size: 20px;
      font-weight: bold;
    }

    .notification-message {
      flex: 1;
    }

    .notification-close {
      font-size: 24px;
      opacity: 0.6;
      transition: opacity 0.2s;
    }

    .notification-close:hover {
      opacity: 1;
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `]
})
export class NotificationComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  
  // Subject pour gérer la désinscription (pattern takeUntil)
  private destroy$ = new Subject<void>();

  constructor(private notificationService: NotificationService) {}

  /**
   * Lifecycle Hook: ngOnInit
   * S'abonne au flux de notifications lors de l'initialisation
   * Utilise takeUntil pour automatiser le nettoyage
   */
  ngOnInit(): void {
    console.log('NotificationComponent: ngOnInit called');
    
    // S'abonner aux notifications avec takeUntil pour gérer la désinscription
    this.notificationService.notifications$
      .pipe(takeUntil(this.destroy$))
      .subscribe(notification => {
        this.notifications.push(notification);
        
        // Auto-suppression après 5 secondes
        setTimeout(() => {
          this.removeNotification(notification.id);
        }, 5000);
      });
  }

  /**
   * Lifecycle Hook: ngOnDestroy
   * Nettoie les abonnements RxJS avant la destruction du composant
   */
  ngOnDestroy(): void {
    console.log('NotificationComponent: ngOnDestroy called - Cleaning up subscriptions');
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Supprime une notification de la liste
   */
  removeNotification(id: string): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }

  /**
   * Retourne l'icône appropriée selon le type
   */
  getIcon(type: NotificationType): string {
    switch (type) {
      case NotificationType.SUCCESS:
        return '✓';
      case NotificationType.ERROR:
        return '✗';
      case NotificationType.INFO:
        return 'ℹ';
      case NotificationType.WARNING:
        return '⚠';
      default:
        return '•';
    }
  }
}
