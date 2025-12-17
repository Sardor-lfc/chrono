// main entry point for notifications module
// you can import everything from here

// context and main hook
export { NotificationProvider, useNotifications } from './NotificationContext'

// types
export type { Notification, NotificationType, NotificationContextType } from './types'

// components
export {
  NotificationList,
  NotificationItem,
  NotificationHeader,
  FilterTabs,
  EmptyState
} from './components'

// api functions (if you need direct access)
export * as notificationApi from './api'

// constants
export {
  NOTIFICATION_ICONS,
  POLLING_INTERVAL
} from './constants'
