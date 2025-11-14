'use client'

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Notification, NotificationContextType } from './types'

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface NotificationProviderProps {
  children: React.ReactNode
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const router = useRouter()
  const { data: session } = useSession()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

  // Get user email from session
  const userEmail = session?.user?.email

  // Fetch notifications from backend
  const fetchNotifications = useCallback(async () => {
    if (!userEmail) {
      setNotifications([])
      setUnreadCount(0)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/notifications?userEmail=${encodeURIComponent(userEmail)}`
      )

      if (!response.ok) {
        throw new Error('Failed to fetch notifications')
      }

      const data: Notification[] = await response.json()
      setNotifications(data)

      // Calculate unread count
      const unread = data.filter((n) => !n.read).length
      setUnreadCount(unread)
    } catch (err) {
      console.error('Error fetching notifications:', err)
      setError(err instanceof Error ? err.message : 'Failed to load notifications')
    } finally {
      setLoading(false)
    }
  }, [userEmail, API_BASE_URL])

  // Mark a notification as read
  const markAsRead = useCallback(
    async (notificationId: number) => {
      if (!userEmail) return

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/notifications/${notificationId}/read?userEmail=${encodeURIComponent(userEmail)}`,
          {
            method: 'PUT'
          }
        )

        if (!response.ok) {
          throw new Error('Failed to mark notification as read')
        }

        // Update local state
        setNotifications((prev) =>
          prev.map((n) =>
            n.id === notificationId ? { ...n, read: true, readAt: new Date().toISOString() } : n
          )
        )
        setUnreadCount((prev) => Math.max(0, prev - 1))
      } catch (err) {
        console.error('Error marking notification as read:', err)
      }
    },
    [userEmail, API_BASE_URL]
  )

  // Mark all notifications as read
  const markAllAsRead = useCallback(async () => {
    if (!userEmail) return

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/notifications/read-all?userEmail=${encodeURIComponent(userEmail)}`,
        {
          method: 'PUT'
        }
      )

      if (!response.ok) {
        throw new Error('Failed to mark all notifications as read')
      }

      // Update local state
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, read: true, readAt: new Date().toISOString() }))
      )
      setUnreadCount(0)
    } catch (err) {
      console.error('Error marking all notifications as read:', err)
    }
  }, [userEmail, API_BASE_URL])

  // Navigate to the notification's related entity
  const navigateToNotification = useCallback(
    (notification: Notification) => {
      // Mark as read when clicking
      if (!notification.read) {
        markAsRead(notification.id)
      }

      // Navigate based on entity type
      if (notification.entityType === 'project' && notification.entityId) {
        // Navigate to ClientPortal with project context
        router.push(`/ClientPortal?projectId=${notification.entityId}&openComments=true`)
      } else if (notification.entityType === 'timesheet' && notification.entityId) {
        // Navigate to timesheets with comment context
        router.push(`/ClientPortal?timesheetId=${notification.entityId}&openComments=true`)
      }
    },
    [markAsRead, router]
  )

  // Fetch notifications on mount and when user changes
  useEffect(() => {
    if (userEmail) {
      fetchNotifications()

      // Poll for new notifications every 30 seconds
      const interval = setInterval(fetchNotifications, 30000)
      return () => clearInterval(interval)
    }
  }, [userEmail, fetchNotifications])

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    loading,
    error,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    navigateToNotification
  }

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}
