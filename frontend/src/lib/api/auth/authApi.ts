import { getSession } from "next-auth/react";
import { SessionWithToken } from '../shared/types';
import { AUTH_ENDPOINTS, PROFILE_ENDPOINTS, ERROR_MESSAGES, API_DEFAULTS } from '../../constants';

// Extend the session type to include accessToken
declare module "next-auth" {
  interface Session {
    accessToken?: string;
  }
}

// -------------------------
// FETCH WITH AUTHENTICATION
// -------------------------
// Used for making authenticated API requests across the application
export async function fetchWithAuth(url: string) {
  const session = await getSession();
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
    },
  });
  return res.json();
}

// -------------------------
// CHECK USER AUTHENTICATION
// -------------------------
// Used to verify if user is authenticated before accessing protected pages
export async function checkAuth(): Promise<boolean> {
  try {
    const session = await getSession();
    return !!session?.accessToken;
  } catch (error) {
    console.error('Error checking authentication:', error);
    return false;
  }
}

// -------------------------
// GET USER SESSION
// -------------------------
// Used to get current user session information
export async function getUserSession(): Promise<SessionWithToken | null> {
  try {
    const session = await getSession();
    return session;
  } catch (error) {
    console.error('Error getting user session:', error);
    return null;
  }
}

// -------------------------
// LOGOUT USER
// -------------------------
// Used to logout user and clear session
export async function logoutUser(): Promise<void> {
  try {
    // Clear session and redirect to login
    await fetch(AUTH_ENDPOINTS.LOGIN, {
      method: 'POST',
    });
  } catch (error) {
    console.error('Error logging out user:', error);
  }
}

// -------------------------
// DELETE USER ACCOUNT
// -------------------------
// Used to permanently delete user account and all associated data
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

    if (response.ok) {
      const message = await response.text();
      return { success: true, message };
    } else {
      const errorMessage = await response.text();
      throw new Error(errorMessage || ERROR_MESSAGES.ACCOUNT_DELETE_FAILED);
    }
  } catch (error) {
    console.error('Error deleting account:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : ERROR_MESSAGES.ACCOUNT_DELETE_FAILED
    };
  }
} 