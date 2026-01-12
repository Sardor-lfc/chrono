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

export const billingApi = {
  async getPlans(): Promise<any[]> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/billing/plans`, {
      method: 'GET',
      headers,
    });
    if (!response.ok) throw new Error('Failed to fetch plans');
    return response.json();
  },

  async getSubscription(): Promise<any> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/billing/subscription`, {
      method: 'GET',
      headers,
    });
    if (!response.ok) throw new Error('Failed to fetch subscription');
    return response.json();
  },

  async updateSubscription(planId: string): Promise<void> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/billing/subscription`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ planId }),
    });
    if (!response.ok) throw new Error('Failed to update subscription');
  },

  async getUsage(): Promise<any> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/billing/usage`, {
      method: 'GET',
      headers,
    });
    if (!response.ok) throw new Error('Failed to fetch usage');
    return response.json();
  },

  async getInvoices(): Promise<any[]> {
    const headers = await getAuthHeaders();
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/billing/invoices`, {
      method: 'GET',
      headers,
    });
    if (!response.ok) throw new Error('Failed to fetch invoices');
    return response.json();
  },
};
