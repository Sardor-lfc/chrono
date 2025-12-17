// barrel file for notification components
// makes imports cleaner: import { NotificationList } from './components'

export { default as NotificationList } from './NotificationList'
export { default as NotificationItem } from './NotificationItem'
export { default as NotificationHeader } from './NotificationHeader'
export { default as FilterTabs } from './FilterTabs'
export { default as EmptyState } from './EmptyState'

// re-export types that other components might need
export type { ViewMode } from './FilterTabs'
