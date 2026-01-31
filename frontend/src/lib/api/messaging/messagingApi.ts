import { getSession } from 'next-auth/react';
import type { Conversation, Message, AvailableUser } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

async function getAuthHeaders(): Promise<HeadersInit> {
  const session = await getSession();
  return {
    'Content-Type': 'application/json',
    ...(session?.accessToken ? { 'Authorization': `Bearer ${session.accessToken}` } : {}),
  };
}

export async function fetchConversations(): Promise<Conversation[]> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/messages/conversations`, { headers });
  if (!res.ok) return [];
  return res.json();
}

export async function createConversation(participantId: string): Promise<Conversation> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/messages/conversations`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ participantId }),
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || 'Failed to create conversation');
  }
  return res.json();
}

export async function getConversation(id: string): Promise<Conversation> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/messages/conversations/${id}`, { headers });
  if (!res.ok) throw new Error('Failed to get conversation');
  return res.json();
}

export async function deleteConversation(id: string): Promise<void> {
  const headers = await getAuthHeaders();
  await fetch(`${API_BASE}/api/messages/conversations/${id}`, {
    method: 'DELETE',
    headers,
  });
}

export async function sendMessage(conversationId: string, content: string): Promise<Message> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/messages/conversations/${conversationId}/messages`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ content }),
  });
  if (!res.ok) throw new Error('Failed to send message');
  return res.json();
}

export async function markConversationAsRead(conversationId: string): Promise<void> {
  const headers = await getAuthHeaders();
  await fetch(`${API_BASE}/api/messages/conversations/${conversationId}/read`, {
    method: 'POST',
    headers,
    body: JSON.stringify({}),
  });
}

export async function getUnreadCount(): Promise<number> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/messages/unread-count`, { headers });
  if (!res.ok) return 0;
  const data = await res.json();
  return data.unreadCount;
}

export async function fetchAvailableUsers(): Promise<AvailableUser[]> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/messages/available-users`, { headers });
  if (!res.ok) return [];
  return res.json();
}
