import { getSession } from 'next-auth/react';
import { fetchWithRetry } from '../fetchWithRetry';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface TwoFactorStatusResponse {
  twoFactorEnabled: boolean;
}

interface TwoFactorSetupResponse {
  otpauthUrl: string;
  secret: string;
}

interface PasswordChangeResponse {
  passwordLastChanged?: string;
}

async function getAuthHeaders(): Promise<HeadersInit> {
  const session = await getSession();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${session?.accessToken}`,
  };
}

export async function getTwoFactorStatus(): Promise<boolean> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/2fa/status`, {
    method: 'GET',
    headers,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Failed to get 2FA status');
  }

  const data: TwoFactorStatusResponse = await res.json();
  return Boolean(data.twoFactorEnabled);
}

export async function setupTwoFactor(): Promise<TwoFactorSetupResponse> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/2fa/setup`, {
    method: 'POST',
    headers,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Failed to setup 2FA');
  }

  return res.json();
}

export async function disableTwoFactor(): Promise<void> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/2fa/disable`, {
    method: 'POST',
    headers,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Failed to disable 2FA');
  }
}

export async function verifyTwoFactorCode(code: string): Promise<void> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/2fa/verify`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ code }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Invalid verification code');
  }
}

export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<string | null> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE}/api/auth/change-password`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      currentPassword,
      newPassword,
      changedAt: new Date().toISOString(),
    }),
  });

  if (!res.ok) {
    let msg = 'Failed to change password';
    try {
      const data = await res.json();
      msg = data.message || msg;
    } catch {
      msg = res.statusText || msg;
    }
    throw new Error(msg);
  }

  try {
    const data: PasswordChangeResponse = await res.json();
    return data.passwordLastChanged || null;
  } catch {
    return null;
  }
}
