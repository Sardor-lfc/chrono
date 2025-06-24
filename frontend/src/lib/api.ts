const API_BASE_URL = 'http://localhost:8080/api/clients';

export interface ClientEntryDTO {
  id?: number;
  clientName: string;
  maxHours: number;
  hourlyRate: number;
  projects: string; // Comma-separated string
  team: string;
  status?: string;
  startTime: string;
  endTime: string;
  description: string;
}

// Fetch all clients from Spring Boot API
export async function fetchClients(): Promise<ClientEntryDTO[]> {
  try {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching clients:', error);
    throw error;
  }
}

// Create a new client entry
export async function createClient(clientData: Omit<ClientEntryDTO, 'id'>): Promise<ClientEntryDTO> {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clientData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating client:', error);
    throw error;
  }
}

// Update an existing client entry
export async function updateClient(id: number, clientData: Omit<ClientEntryDTO, 'id'>): Promise<ClientEntryDTO> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clientData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error updating client:', error);
    throw error;
  }
}

// Delete a client entry
export async function deleteClient(id: number): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error deleting client:', error);
    throw error;
  }
} 
// lib/api.ts
import { getSession } from "next-auth/react";

// Extend the session type to include accessToken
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
