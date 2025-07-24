// =================================
// AUTHENTICATION API FUNCTIONS
// =================================
// This file contains all authentication-related API functions
// Import this file in: pages/login.tsx, pages/register.tsx, and anywhere auth is needed

import { getSession } from "next-auth/react";
import { SessionWithToken } from '../shared/types';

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
    await fetch('/api/auth/signout', {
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
      throw new Error('No authentication token found');
    }

    const response = await fetch('http://localhost:8080/api/profile', {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${session.accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const message = await response.text();
      return { success: true, message };
    } else {
      const errorMessage = await response.text();
      throw new Error(errorMessage || 'Failed to delete account');
    }
  } catch (error) {
    console.error('Error deleting account:', error);
    return { 
      success: false, 
      message: error instanceof Error ? error.message : 'Failed to delete account' 
    };
  }
} 