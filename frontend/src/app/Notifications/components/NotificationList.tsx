'use client'

import React, { useState } from 'react'
import { useNotifications } from '../NotificationContext'
import NotificationItem from './NotificationItem'
import { Loader2, Archive, CheckCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

type ViewMode = 'unread' | 'archive'

const NotificationList: React.FC = () => {
  const { notifications, unreadCount, loading, markAllAsRead, navigateToNotification } =
    useNotifications()
  const [viewMode, setViewMode] = useState<ViewMode>('unread')

  // Split notifications into unread and read
  const unreadNotifications = notifications.filter((n) => !n.read)
  const readNotifications = notifications.filter((n) => n.read)

  // Determine what to display based on view mode
  const displayedNotifications =
    viewMode === 'unread' ? unreadNotifications : readNotifications

  if (loading && notifications.length === 0) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
        <span className="ml-2 text-sm text-gray-500">Loading notifications...</span>
      </div>
    )
  }

  if (notifications.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-sm">No notifications yet</p>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-900">Notifications</h3>
          {unreadCount > 0 && (
            <span className="text-xs text-gray-500 bg-blue-100 px-2 py-1 rounded-full font-medium">
              {unreadCount} new
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllAsRead}
            className="text-xs text-blue-600 hover:text-blue-700"
          >
            <CheckCheck className="h-3 w-3 mr-1" />
            Mark all read
          </Button>
        )}
      </div>

      {/* Filter Toggle */}
      <div className="border-b px-4 py-2 bg-gray-50">
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('unread')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              viewMode === 'unread'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setViewMode('archive')}
            className={`px-3 py-1 text-xs rounded-full transition-colors flex items-center gap-1 ${
              viewMode === 'archive'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Archive className="h-3 w-3" />
            Archive ({readNotifications.length})
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {displayedNotifications.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">
              {viewMode === 'unread'
                ? 'No unread notifications'
                : 'No archived notifications'}
            </p>
          </div>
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
