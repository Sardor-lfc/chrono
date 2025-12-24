// Notification types

export type NotificationType =
  | 'COMMENT'
  | 'REPLY'
  | 'MENTION'
  | 'PROJECT_UPDATE'
  | 'TIMESHEET_UPDATE';

// Single notification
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

// Notification context for React context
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

// Notification settings in user preferences
export interface NotificationSettings {
  emailNotifications: {
    projectUpdates: boolean;
    timeReminders: boolean;
    teamInvitations: boolean;
    weeklyReports: boolean;
    security: boolean;
  };
  pushNotifications: {
    timerAlerts: boolean;
    breakReminders: boolean;
    taskDeadlines: boolean;
    teamMessages: boolean;
  };
  inAppNotifications: {
    mentions: boolean;
    comments: boolean;
    approvals: boolean;
    milestones: boolean;
  };
  frequency: 'immediate' | 'daily' | 'weekly' | 'never';
}
