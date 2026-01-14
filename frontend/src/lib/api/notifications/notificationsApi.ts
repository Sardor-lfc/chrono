import { fetchGet, fetchPut } from '../fetchWithRetry';
import { Notification } from '@/types/notification';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

function buildUrl(path: string, userEmail: string): string {
  const encoded = encodeURIComponent(userEmail);
  return `${API_BASE}${path}${path.includes('?') ? '&' : '?'}userEmail=${encoded}`;
}

export async function fetchNotifications(userEmail: string): Promise<Notification[]> {
  return fetchGet<Notification[]>(buildUrl('/api/notifications', userEmail));
}

export async function markNotificationAsRead(
  notificationId: number,
  userEmail: string
): Promise<void> {
  await fetchPut<void>(buildUrl(`/api/notifications/${notificationId}/read`, userEmail), {});
}

export async function markAllNotificationsAsRead(userEmail: string): Promise<void> {
  await fetchPut<void>(buildUrl('/api/notifications/read-all', userEmail), {});
}
