export type NotificationType =
  | 'COMMENT'
  | 'REPLY'
  | 'MENTION'
  | 'PROJECT_UPDATE'
  | 'TIMESHEET_UPDATE';

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  entityType?: string;
  entityId?: number;
  commentId?: number;
  read: boolean;
  createdAt: string;
  readAt?: string;
  authorName?: string;
  authorAvatar?: string;
}

export interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  fetchNotifications: () => Promise<void>;
  markAsRead: (notificationId: number) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  navigateToNotification: (notification: Notification) => void;
}
