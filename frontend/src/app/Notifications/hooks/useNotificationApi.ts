import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Notification } from '../types'
import * as api from '../api'
import { POLLING_INTERVAL } from '../constants'

interface UseNotificationApiProps {
  userEmail: string | null | undefined
}

// this hook handles all the notification logic
// keeps the context file clean and easy to read
export function useNotificationApi({ userEmail }: UseNotificationApiProps) {
  const router = useRouter()

  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // counts how many notifications are unread
  const countUnread = (items: Notification[]) => items.filter((n) => !n.read).length

  // loads notifications from the server
  const fetchNotifications = useCallback(async () => {
    if (!userEmail) {
      setNotifications([])
      setUnreadCount(0)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const data = await api.fetchNotifications(userEmail)
      setNotifications(data)
      setUnreadCount(countUnread(data))
    } catch (err) {
      console.error('Error fetching notifications:', err)
      setError(err instanceof Error ? err.message : 'Failed to load notifications')
    } finally {
      setLoading(false)
    }
  }, [userEmail])

  // marks one notification as read and updates local state
  const markAsRead = useCallback(
    async (notificationId: number) => {
      if (!userEmail) return

      try {
        await api.markNotificationAsRead(notificationId, userEmail)

        // update the notification in our local list
        setNotifications((prev) =>
          prev.map((n) =>
            n.id === notificationId
              ? { ...n, read: true, readAt: new Date().toISOString() }
              : n
          )
        )
        setUnreadCount((prev) => Math.max(0, prev - 1))
      } catch (err) {
        console.error('Error marking notification as read:', err)
      }
    },
    [userEmail]
  )

  // marks everything as read at once
  const markAllAsRead = useCallback(async () => {
    if (!userEmail) return

    try {
      await api.markAllNotificationsAsRead(userEmail)

      // update all notifications in local state
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, read: true, readAt: new Date().toISOString() }))
      )
      setUnreadCount(0)
    } catch (err) {
      console.error('Error marking all notifications as read:', err)
    }
  }, [userEmail])

  // takes you to whatever the notification is about
  const navigateToNotification = useCallback(
    (notification: Notification) => {
      // mark it read when they click
      if (!notification.read) {
        markAsRead(notification.id)
      }

      // figure out where to go based on type
      const { entityType, entityId } = notification

      if (entityType === 'project' && entityId) {
        router.push(`/ClientPortal?projectId=${entityId}&openComments=true`)
      } else if (entityType === 'timesheet' && entityId) {
        router.push(`/ClientPortal?timesheetId=${entityId}&openComments=true`)
      }
    },
    [markAsRead, router]
  )

  // fetch on mount and set up polling
  useEffect(() => {
    if (!userEmail) return

    fetchNotifications()

    // check for new notifications every 30 seconds
    const interval = setInterval(fetchNotifications, POLLING_INTERVAL)
    return () => clearInterval(interval)
  }, [userEmail, fetchNotifications])

  return {
    notifications,
    unreadCount,
    loading,
    error,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    navigateToNotification
  }
}
