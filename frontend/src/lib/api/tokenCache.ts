import { getSession } from 'next-auth/react';

// cache the access token in-memory so we don't hit /api/auth/session on every request.
// NextAuth's getSession() does a round-trip, which adds up fast on pages with many fetches.
let cachedToken: string | null = null;
let cachedTokenExpiresAt = 0;

// refresh just before the underlying session would expire. NextAuth defaults to 30d sessions
// but our JWTs expire in 24h, so a 60s grace window is plenty.
const TOKEN_TTL_MS = 60_000;

export async function getAccessToken(): Promise<string | null> {
  const now = Date.now();
  if (cachedToken && cachedTokenExpiresAt > now) {
    return cachedToken;
  }
  try {
    const session = await getSession();
    const token = (session as { accessToken?: string } | null)?.accessToken ?? null;
    cachedToken = token;
    cachedTokenExpiresAt = now + TOKEN_TTL_MS;
    return token;
  } catch {
    return null;
  }
}

// call this when a request hits 401 so the next request re-fetches the session
export function invalidateToken() {
  cachedToken = null;
  cachedTokenExpiresAt = 0;
}

export async function authHeaders(): Promise<Record<string, string>> {
  const token = await getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
