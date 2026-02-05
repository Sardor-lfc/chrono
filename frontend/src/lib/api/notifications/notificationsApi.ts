import { fetchGet, fetchPut } from '../fetchWithRetry';
import { Notification } from '@/types/notification';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export async function fetchNotifications(): Promise<Notification[]> {
  return fetchGet<Notification[]>(`${API_BASE}/api/notifications`);
}

export async function markNotificationAsRead(notificationId: number): Promise<void> {
  await fetchPut<void>(`${API_BASE}/api/notifications/${notificationId}/read`, {});
}

export async function markAllNotificationsAsRead(): Promise<void> {
  await fetchPut<void>(`${API_BASE}/api/notifications/read-all`, {});
}
