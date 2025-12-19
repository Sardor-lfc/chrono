// 
// CLIENTS PAGE API FUNCTIONS
// 
// This file contains all API functions used in the Clients page
// Import this file in: src/app/Clients/

import { ClientEntryDTO } from '../shared/types';
import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry';

// Backend API endpoint for clients
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/clients`;

// 
// FETCH ALL CLIENTS
// 
export async function fetchClients(): Promise<ClientEntryDTO[]> {
  return fetchGet<ClientEntryDTO[]>(`${API_BASE_URL}?paginated=false`);
}

// 
// CREATE NEW CLIENT
// 
export async function createClient(clientData: Omit<ClientEntryDTO, 'id'>): Promise<ClientEntryDTO> {
  return fetchPost<ClientEntryDTO>(API_BASE_URL, clientData);
}

// 
// UPDATE EXISTING CLIENT
// 
export async function updateClient(id: number, clientData: Omit<ClientEntryDTO, 'id'>): Promise<ClientEntryDTO> {
  return fetchPut<ClientEntryDTO>(`${API_BASE_URL}/${id}`, clientData);
}

// 
// DELETE CLIENT
// 
export async function deleteClient(id: number): Promise<void> {
  await fetchDelete(`${API_BASE_URL}/${id}`);
}
