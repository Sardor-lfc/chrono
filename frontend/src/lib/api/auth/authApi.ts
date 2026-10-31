import { getSession } from "next-auth/react";
import type { SessionWithToken } from '@/types';
import { AUTH_ENDPOINTS, PROFILE_ENDPOINTS, ERROR_MESSAGES, API_DEFAULTS } from '../../constants';

declare module "next-auth" {
  interface Session {
    accessToken?: string;
  }
}

export async function fetchWithAuth(url: string) {
  const session = await getSession();
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
    },
  });
  return res.json();
}

export async function checkAuth(): Promise<boolean> {
  try {
    const session = await getSession();
    return !!session?.accessToken;
  } catch (err) {
    console.error('Error checking authentication:', err);
    return false;
  }
}

export async function getUserSession(): Promise<SessionWithToken | null> {
  try {
    return await getSession();
  } catch (err) {
    console.error('Error getting user session:', err);
    return null;
  }
}

export async function logoutUser(): Promise<void> {
  try {
    const session = await getSession();
    if (!session?.accessToken) return;

    await fetch(AUTH_ENDPOINTS.LOGOUT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${session.accessToken}` },
    });
  } catch (err) {
    console.error('Error logging out user:', err);
  }
}

export async function deleteAccount(): Promise<{ success: boolean; message: string }> {
  try {
    const session = await getSession();

    if (!session?.accessToken) {
      throw new Error(ERROR_MESSAGES.NO_AUTH_TOKEN);
    }

    const response = await fetch(PROFILE_ENDPOINTS.DELETE, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${session.accessToken}`,
        'Content-Type': API_DEFAULTS.CONTENT_TYPE,
      },
    });

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(errorMessage || ERROR_MESSAGES.ACCOUNT_DELETE_FAILED);
    }

    return { success: true, message: await response.text() };
  } catch (err) {
    console.error('Error deleting account:', err);
    return {
      success: false,
      message: err instanceof Error ? err.message : ERROR_MESSAGES.ACCOUNT_DELETE_FAILED
    };
  }
}
