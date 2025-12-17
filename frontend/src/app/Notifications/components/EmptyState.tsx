'use client'

import React from 'react'
import { Loader2 } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { ViewMode } from './FilterTabs'

interface EmptyStateProps {
  type: 'loading' | 'no-notifications' | 'empty-view'
  viewMode?: ViewMode
}

// shows different empty states based on what's happening
// loading spinner, no notifications message, or empty tab message
const EmptyState: React.FC<EmptyStateProps> = ({ type, viewMode }) => {
  const { themeColors } = useTheme()

  if (type === 'loading') {
    return (
      <div
        className="flex items-center justify-center py-8"
        style={{ backgroundColor: themeColors.background }}
      >
        <Loader2
          className="h-5 w-5 animate-spin"
          style={{ color: themeColors.primary }}
        />
        <span
          className="ml-2 text-sm"
          style={{ color: themeColors.secondary }}
        >
          Loading notifications...
        </span>
      </div>
    )
  }

  if (type === 'no-notifications') {
    return (
      <div
        className="text-center py-12"
        style={{ backgroundColor: themeColors.background }}
      >
        <p className="text-sm" style={{ color: themeColors.secondary }}>
          No notifications yet
        </p>
      </div>
    )
  }

  // empty-view - when a tab (unread/archive) has no items
  const message = viewMode === 'unread'
    ? 'No unread notifications'
    : 'No archived notifications'

  return (
    <div
      className="text-center py-8"
      style={{ backgroundColor: themeColors.background }}
    >
      <p className="text-sm" style={{ color: themeColors.secondary }}>
        {message}
      </p>
    </div>
  )
}

export default EmptyState
