"use client";

import { ClientEntryFormData } from "../types";

export function useClientHandlers(
  setClientEntries: React.Dispatch<React.SetStateAction<ClientEntryFormData[]>>,
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>,
  setShowClientForm: React.Dispatch<React.SetStateAction<boolean>>,
  setEditingClient: React.Dispatch<React.SetStateAction<ClientEntryFormData | null>>
) {

  // fetches all clients from backend
  const fetchClients = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients?paginated=false`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const clients = await response.json();
      console.log('=== RAW CLIENTS FROM BACKEND ===', clients);

      if (!Array.isArray(clients)) {
        console.warn('Clients response is not an array:', clients);
        setClientEntries([]);
        return;
      }

      // map backend fields to frontend fields
      const formattedClients = clients.map((client: any) => ({
        id: client.id,
        entryDate: client.entryDate || '',
        startTime: client.startTime || '',
        endTime: client.endTime || '',
        client: client.clientName || '', // backend uses clientName
        description: client.description || '',
        createdAt: client.createdAt,
      }));

      console.log('=== FORMATTED CLIENTS ===', formattedClients);
      setClientEntries(formattedClients);
    } catch (error) {
      console.error('Error fetching clients:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not load clients. Please try again.' }
      });
    }
  };

  // creates a new client entry
  const createClient = async (clientData: Omit<ClientEntryFormData, 'id'>) => {
    try {
      // map frontend fields to backend fields
      const backendData = {
        clientName: clientData.client, // backend expects clientName not client
        startTime: clientData.startTime,
        endTime: clientData.endTime,
        description: clientData.description,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(backendData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const newClient = await response.json();

      // refresh the list to get updated data
      await fetchClients();

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Created',
        data: newClient
      });

      setShowClientForm(false);
      setEditingClient(null);

    } catch (error) {
      console.error('Error creating client:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save client. Please try again.' }
      });
    }
  };

  // updates an existing client entry
  const updateClient = async (clientData: ClientEntryFormData) => {
    try {
      // map frontend fields to backend fields
      const backendData = {
        clientName: clientData.client, // backend expects clientName
        startTime: clientData.startTime,
        endTime: clientData.endTime,
        description: clientData.description,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients/${clientData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(backendData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // refresh the list
      await fetchClients();

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Updated',
        data: { message: 'Client entry updated successfully' }
      });

      setShowClientForm(false);
      setEditingClient(null);

    } catch (error) {
      console.error('Error updating client:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not update client. Please try again.' }
      });
    }
  };

  // removes a client entry
  const deleteClient = async (clientId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients/${clientId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // refresh the list
      await fetchClients();

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Deleted',
        data: { id: clientId }
      });

    } catch (error) {
      console.error('Error deleting client:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not delete client. Please try again.' }
      });
    }
  };

  // handles form submit - figures out if create or update
  const handleClientSubmit = async (formData: ClientEntryFormData | Omit<ClientEntryFormData, 'id'>) => {
    if ('id' in formData && formData.id) {
      await updateClient(formData as ClientEntryFormData);
    } else {
      await createClient(formData);
    }
  };

  return {
    fetchClients,
    createClient,
    updateClient,
    deleteClient,
    handleClientSubmit,
  };
}
