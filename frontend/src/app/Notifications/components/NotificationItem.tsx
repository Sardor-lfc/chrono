'use client'

import React from 'react'
import { Clock } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { useTheme } from '@/contexts/ThemeContext'
import { Notification } from '../types'
import {
  NOTIFICATION_ICONS,
  DEFAULT_ICON
} from '../constants'

interface NotificationItemProps {
  notification: Notification
  onClick: (notification: Notification) => void
}

// a single notification row
// shows icon, title, message, and time
const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onClick }) => {
  const { themeColors } = useTheme()

  // grab icon from constants, use default if type is weird
  const Icon = NOTIFICATION_ICONS[notification.type] || DEFAULT_ICON

  // turn timestamp into "2 hours ago" format
  const timeAgo = notification.createdAt
    ? formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })
    : 'Recently'

  // unread notifications get a tinted background using the accent color
  const bgStyle: React.CSSProperties = notification.read
    ? { backgroundColor: themeColors.background }
    : { backgroundColor: `${themeColors.accent}10` }

  return (
    <div
      onClick={() => onClick(notification)}
      className="border-b last:border-b-0 px-3 sm:px-4 py-2.5 sm:py-3 cursor-pointer transition-all hover:opacity-90"
      style={{
        ...bgStyle,
        borderColor: `${themeColors.secondary}20`
      }}
    >
      <div className="flex gap-2 sm:gap-3">
        {/* icon on the left - uses primary color */}
        <div className="flex-shrink-0" style={{ color: themeColors.primary }}>
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>

        {/* main content */}
        <div className="flex-1 min-w-0">
          {/* title row with unread dot */}
          <div className="flex items-start justify-between gap-2">
            <p
              className="text-sm font-medium"
              style={{
                color: notification.read ? themeColors.secondary : themeColors.primary
              }}
            >
              {notification.title}
            </p>
            {!notification.read && (
              <span
                className="flex-shrink-0 h-2 w-2 rounded-full mt-1"
                style={{ backgroundColor: themeColors.accent }}
              />
            )}
          </div>

          {/* message preview */}
          <p
            className="text-sm mt-1 line-clamp-2"
            style={{ color: themeColors.secondary }}
          >
            {notification.message}
          </p>

          {/* timestamp */}
          <div
            className="flex items-center gap-1 text-xs mt-1"
            style={{ color: `${themeColors.secondary}80` }}
          >
            <Clock className="h-3 w-3" />
            <span>{timeAgo}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationItem
