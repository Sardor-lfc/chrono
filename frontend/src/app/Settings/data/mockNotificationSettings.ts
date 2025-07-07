import { NotificationSettings } from '../types'

export const mockNotificationSettings: NotificationSettings = {
  emailNotifications: {
    projectUpdates: true,
    timeReminders: true,
    teamInvitations: true,
    weeklyReports: false,
    security: true
  },
  pushNotifications: {
    timerAlerts: true,
    breakReminders: true,
    taskDeadlines: true,
    teamMessages: false
  },
  inAppNotifications: {
    mentions: true,
    comments: true,
    approvals: true,
    milestones: true
  },
  frequency: 'immediate'
} 