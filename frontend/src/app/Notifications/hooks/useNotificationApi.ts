import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Notification } from '../types'
import * as api from '../api'
import { POLLING_INTERVAL } from '../constants'

interface UseNotificationApiProps {
  userEmail: string | null | undefined
}

// handles all notification logic so the context stays clean
export function useNotificationApi({ userEmail }: UseNotificationApiProps) {
  const router = useRouter()

  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const countUnread = (items: Notification[]) => items.filter((n) => !n.read).length

  const fetchNotifications = useCallback(async () => {
    if (!userEmail) {
      setNotifications([])
      setUnreadCount(0)
      return
    }

    setLoading(true)
    setError(null)

    try {
      // backend now gets userEmail from JWT, no need to pass it
      const data = await api.fetchNotifications()
      setNotifications(data)
      setUnreadCount(countUnread(data))
    } catch (err) {
      console.error('Error fetching notifications:', err)
      setError(err instanceof Error ? err.message : 'Failed to load notifications')
    } finally {
      setLoading(false)
    }
  }, [userEmail])

  const markAsRead = useCallback(
    async (notificationId: number) => {
      if (!userEmail) return

      // mark it read in the ui first, revert if the call fails
      const snapshot = notifications
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notificationId
            ? { ...n, read: true, readAt: new Date().toISOString() }
            : n
        )
      )
      setUnreadCount((prev) => Math.max(0, prev - 1))

      try {
        await api.markNotificationAsRead(notificationId)
      } catch (err) {
        console.error('Error marking notification as read:', err)
        setNotifications(snapshot)
        setUnreadCount(countUnread(snapshot))
      }
    },
    [userEmail, notifications]
  )

  const markAllAsRead = useCallback(async () => {
    if (!userEmail) return

    const snapshot = notifications
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true, readAt: new Date().toISOString() }))
    )
    setUnreadCount(0)

    try {
      await api.markAllNotificationsAsRead()
    } catch (err) {
      console.error('Error marking all notifications as read:', err)
      setNotifications(snapshot)
      setUnreadCount(countUnread(snapshot))
    }
  }, [userEmail, notifications])

  const navigateToNotification = useCallback(
    (notification: Notification) => {
      if (!notification.read) {
        markAsRead(notification.id)
      }

      const { entityType, entityId } = notification

      if (entityType === 'project' && entityId) {
        router.push(`/ClientPortal?projectId=${entityId}&openComments=true`)
      } else if (entityType === 'timesheet' && entityId) {
        router.push(`/ClientPortal?timesheetId=${entityId}&openComments=true`)
      }
    },
    [markAsRead, router]
  )

  useEffect(() => {
    if (!userEmail) return

    fetchNotifications()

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
