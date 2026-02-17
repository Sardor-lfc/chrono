'use client'

import React from 'react'
import { CheckCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/ThemeContext'

interface NotificationHeaderProps {
  unreadCount: number
  onMarkAllRead: () => void
}

// the top part of the notifications dropdown
// shows title, badge count, and mark all as read button
const NotificationHeader: React.FC<NotificationHeaderProps> = ({
  unreadCount,
  onMarkAllRead
}) => {
  const { themeColors } = useTheme()

  return (
    <div
      className="flex items-center justify-between border-b px-3 sm:px-4 py-2.5 sm:py-3"
      style={{ backgroundColor: themeColors.background }}
    >
      <div className="flex items-center gap-2">
        <h3
          className="text-sm sm:text-base font-semibold"
          style={{ color: themeColors.primary }}
        >
          Notifications
        </h3>
        {unreadCount > 0 && (
          <span
            className="text-xs px-2 py-1 rounded-full font-medium"
            style={{
              backgroundColor: `${themeColors.accent}20`,
              color: themeColors.accent
            }}
          >
            {unreadCount} new
          </span>
        )}
      </div>
      {unreadCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onMarkAllRead}
          className="text-xs hover:opacity-80"
          style={{ color: themeColors.primary }}
        >
          <CheckCheck className="h-3 w-3 mr-1" />
          Mark all read
        </Button>
      )}
    </div>
  )
}

export default NotificationHeader
