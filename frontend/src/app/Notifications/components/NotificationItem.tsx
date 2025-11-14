'use client'

import React from 'react'
import { Notification, NotificationType } from '../types'
import {
  MessageCircle,
  Reply,
  AtSign,
  FolderKanban,
  FileText,
  Clock
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface NotificationItemProps {
  notification: Notification
  onClick: (notification: Notification) => void
}

// Get icon based on notification type
const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case 'COMMENT':
      return MessageCircle
    case 'REPLY':
      return Reply
    case 'MENTION':
      return AtSign
    case 'PROJECT_UPDATE':
      return FolderKanban
    case 'TIMESHEET_UPDATE':
      return FileText
    default:
      return MessageCircle
  }
}

// Get color based on notification type
const getNotificationColor = (type: NotificationType) => {
  switch (type) {
    case 'COMMENT':
      return 'text-blue-600'
    case 'REPLY':
      return 'text-green-600'
    case 'MENTION':
      return 'text-purple-600'
    case 'PROJECT_UPDATE':
      return 'text-orange-600'
    case 'TIMESHEET_UPDATE':
      return 'text-indigo-600'
    default:
      return 'text-gray-600'
  }
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onClick }) => {
  const Icon = getNotificationIcon(notification.type)
  const iconColor = getNotificationColor(notification.type)

  // Format timestamp
  const timeAgo = notification.createdAt
    ? formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })
    : 'Recently'

  return (
    <div
      onClick={() => onClick(notification)}
      className={`border-b last:border-b-0 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors ${
        !notification.read ? 'bg-blue-50' : ''
      }`}
    >
      <div className="flex gap-3">
        <div className={`flex-shrink-0 ${iconColor}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className={`text-sm font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
              {notification.title}
            </p>
            {!notification.read && (
              <span className="flex-shrink-0 h-2 w-2 bg-blue-500 rounded-full mt-1"></span>
            )}
          </div>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">{notification.message}</p>
          <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
            <Clock className="h-3 w-3" />
            <span>{timeAgo}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationItem
