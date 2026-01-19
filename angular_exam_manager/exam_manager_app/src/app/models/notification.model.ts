/**
 * Types de notification
 */
export enum NotificationType {
  SUCCESS = 'success',
  ERROR = 'error',
  INFO = 'info',
  WARNING = 'warning'
}

/**
 * Interface représentant une notification
 */
export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  timestamp: Date;
}
