import { getSession } from 'next-auth/react';

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/user-sessions`;

export interface SessionData {
  id: string;
  device: string;
  browser: string;
  ipAddress: string;
  location: string;
  lastActive: string;
  createdAt: string;
  isCurrent: boolean;
}

class SessionApiService {
  private async getAuthHeaders() {
    const session = await getSession();
    return {
      'Authorization': `Bearer ${session?.accessToken}`,
      'Content-Type': 'application/json',
    };
  }

  async fetchActiveSessions(): Promise<SessionData[]> {
    const headers = await this.getAuthHeaders();
    const response = await fetch(`${BASE_URL}/active`, { headers });
    
    if (!response.ok) {
      throw new Error('Failed to fetch sessions');
    }
    
    const data = await response.json();
    return data.sessions;
  }

  async revokeSession(sessionId: string): Promise<void> {
    const headers = await this.getAuthHeaders();
    const response = await fetch(`${BASE_URL}/revoke/${sessionId}`, {
      method: 'POST',
      headers,
    });

    if (!response.ok) {
      throw new Error('Failed to revoke session');
    }
  }

  async revokeAllOtherSessions(currentSessionId: string): Promise<void> {
    const headers = await this.getAuthHeaders();
    const response = await fetch(`${BASE_URL}/revoke-all-others`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ currentSessionId }),
    });

    if (!response.ok) {
      throw new Error('Failed to revoke other sessions');
    }
  }

  async updateActivity(sessionId: string): Promise<void> {
    const headers = await this.getAuthHeaders();
    const response = await fetch(`${BASE_URL}/update-activity`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ sessionId }),
    });

    if (!response.ok) {
      throw new Error('Failed to update activity');
    }
  }
}

export const sessionApi = new SessionApiService();