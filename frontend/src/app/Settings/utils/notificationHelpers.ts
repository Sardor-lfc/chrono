import { NotificationSettings } from '../types'

/**
 * Updates email notification setting
 */
export const updateEmailNotification = (
  currentSettings: NotificationSettings,
  key: string,
  value: boolean
): Partial<NotificationSettings> => {
  return {
    emailNotifications: {
      ...currentSettings.emailNotifications,
      [key]: value
    }
  }
}

/**
 * Updates push notification setting
 */
export const updatePushNotification = (
  currentSettings: NotificationSettings,
  key: string,
  value: boolean
): Partial<NotificationSettings> => {
  return {
    pushNotifications: {
      ...currentSettings.pushNotifications,
      [key]: value
    }
  }
}

/**
 * Updates in-app notification setting
 */
export const updateInAppNotification = (
  currentSettings: NotificationSettings,
  key: string,
  value: boolean
): Partial<NotificationSettings> => {
  return {
    inAppNotifications: {
      ...currentSettings.inAppNotifications,
      [key]: value
    }
  }
}

/**
 * Enables all notifications of a specific type
 */
export const enableAllNotifications = (
  type: 'email' | 'push' | 'inApp'
): Partial<NotificationSettings> => {
  switch (type) {
    case 'email':
      return {
        emailNotifications: {
          projectUpdates: true,
          timeReminders: true,
          teamInvitations: true,
          weeklyReports: true,
          security: true
        }
      }
    case 'push':
      return {
        pushNotifications: {
          timerAlerts: true,
          breakReminders: true,
          taskDeadlines: true,
          teamMessages: true
        }
      }
    case 'inApp':
      return {
        inAppNotifications: {
          mentions: true,
          comments: true,
          approvals: true,
          milestones: true
        }
      }
  }
}
