import { getSession } from "next-auth/react";

async function getAuthHeaders() {
  const session = await getSession();
  if (!session?.accessToken) {
    throw new Error('No authentication token found');
  }
  return {
    'Authorization': `Bearer ${session.accessToken}`,
    'Content-Type': 'application/json',
  };
}

export const teamApi = {
  async getInvitations(): Promise<any[]> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/team/invitations`, {
      method: 'GET',
      headers,
    });
    if (!response.ok) throw new Error('Failed to fetch invitations');
    return response.json();
  },

  async createInvitation(email: string, role: string): Promise<any> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/team/invitations`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email, role }),
    });
    if (!response.ok) {
      const err = await response.text();
      throw new Error(err || 'Failed to create invitation');
    }
    return response.json();
  },

  async cancelInvitation(id: string): Promise<void> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/team/invitations/${id}`, {
      method: 'DELETE',
      headers,
    });
    if (!response.ok) throw new Error('Failed to cancel invitation');
  },

  async getSize(): Promise<number> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/team/size`, {
      method: 'GET',
      headers,
    });
    if (!response.ok) throw new Error('Failed to fetch team size');
    const data = await response.json();
    return data.teamSize;
  },
};
