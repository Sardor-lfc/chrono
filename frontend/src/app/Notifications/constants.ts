import {
  MessageCircle,
  Reply,
  AtSign,
  FolderKanban,
  FileText,
  LucideIcon
} from 'lucide-react'
import { NotificationType } from './types'

// maps each notification type to its icon
// when you add a new type, just add it here
export const NOTIFICATION_ICONS: Record<NotificationType, LucideIcon> = {
  COMMENT: MessageCircle,
  REPLY: Reply,
  MENTION: AtSign,
  PROJECT_UPDATE: FolderKanban,
  TIMESHEET_UPDATE: FileText
}

// fallback icon when something unexpected happens
export const DEFAULT_ICON = MessageCircle

// how often we check for new notifications (30 seconds)
export const POLLING_INTERVAL = 30000

// note: colors are now handled by the ThemeContext
// icons use the primary theme color instead of hardcoded colors
