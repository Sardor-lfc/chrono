'use client'

import React, { useState } from 'react'
import { useNotifications } from '../NotificationContext'
import { useTheme } from '@/contexts/ThemeContext'
import NotificationItem from './NotificationItem'
import NotificationHeader from './NotificationHeader'
import FilterTabs, { ViewMode } from './FilterTabs'
import EmptyState from './EmptyState'
import { SkeletonList } from '@/components/ui/skeleton'

// main list component that brings everything together
const NotificationList: React.FC = () => {
  const { notifications, unreadCount, loading, markAllAsRead, navigateToNotification } =
    useNotifications()
  const { themeColors } = useTheme()
  const [viewMode, setViewMode] = useState<ViewMode>('unread')

  // split notifications by read status
  const unreadNotifications = notifications.filter((n) => !n.read)
  const readNotifications = notifications.filter((n) => n.read)

  // pick which list to show based on current tab
  const displayedNotifications =
    viewMode === 'unread' ? unreadNotifications : readNotifications

  // show skeleton rows while we're fetching for the first time
  if (loading && notifications.length === 0) {
    return <SkeletonList rows={5} />
  }

  // no notifications at all yet
  if (notifications.length === 0) {
    return <EmptyState type="no-notifications" />
  }

  return (
    <div
      className="w-full rounded-lg shadow-lg border"
      style={{
        backgroundColor: themeColors.background,
        borderColor: `${themeColors.secondary}20`
      }}
    >
      <NotificationHeader
        unreadCount={unreadCount}
        onMarkAllRead={markAllAsRead}
      />

      <FilterTabs
        viewMode={viewMode}
        unreadCount={unreadCount}
        archiveCount={readNotifications.length}
        onViewModeChange={setViewMode}
      />

      <div className="max-h-[60vh] sm:max-h-96 overflow-y-auto">
        {displayedNotifications.length === 0 ? (
          <EmptyState type="empty-view" viewMode={viewMode} />
        ) : (
          <div>
            {displayedNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onClick={navigateToNotification}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationList
