import { Notification } from './types'

// base url for all API calls, falls back to localhost for dev
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

// helper to build the full endpoint url
const buildUrl = (path: string, userEmail: string) => {
  const encodedEmail = encodeURIComponent(userEmail)
  return `${API_BASE_URL}${path}${path.includes('?') ? '&' : '?'}userEmail=${encodedEmail}`
}

// grabs all notifications for a user
export async function fetchNotifications(userEmail: string): Promise<Notification[]> {
  const url = buildUrl('/api/notifications', userEmail)
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Failed to fetch notifications')
  }

  return response.json()
}

// marks a single notification as read
export async function markNotificationAsRead(
  notificationId: number,
  userEmail: string
): Promise<void> {
  const url = buildUrl(`/api/notifications/${notificationId}/read`, userEmail)
  const response = await fetch(url, { method: 'PUT' })

  if (!response.ok) {
    throw new Error('Failed to mark notification as read')
  }
}

// marks all notifications as read in one go
export async function markAllNotificationsAsRead(userEmail: string): Promise<void> {
  const url = buildUrl('/api/notifications/read-all', userEmail)
  const response = await fetch(url, { method: 'PUT' })

  if (!response.ok) {
    throw new Error('Failed to mark all notifications as read')
  }
}
