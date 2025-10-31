// =================================
// CLIENTS PAGE API FUNCTIONS
// =================================
// This file contains all API functions used in the Clients page
// Import this file in: src/app/Clients/

import { ClientEntryDTO } from '../shared/types';

// Backend API endpoint for clients
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/clients`;

// -------------------------
// FETCH ALL CLIENTS
// -------------------------
// Used to display all clients in the Clients page
export async function fetchClients(): Promise<ClientEntryDTO[]> {
  try {
    const response = await fetch(`${API_BASE_URL}?paginated=false`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching clients:', error);
    throw error;
  }
}

// -------------------------
// CREATE NEW CLIENT
// -------------------------
// Used when adding a new client through the AddClientForm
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

// -------------------------
// UPDATE EXISTING CLIENT
// -------------------------
// Used when editing a client through the EditClientForm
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

// -------------------------
// DELETE CLIENT
// -------------------------
// Used when removing a client through the ConfirmationDialog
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