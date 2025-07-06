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