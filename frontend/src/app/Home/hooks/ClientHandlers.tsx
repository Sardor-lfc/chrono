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

      if (!Array.isArray(clients)) {
        console.warn('Clients response is not an array:', clients);
        setClientEntries([]);
        return;
      }

      const formattedClients = clients.map((client: any) => ({
        id: client.id,
        startTime: client.startTime || '',
        endTime: client.endTime || '',
        client: client.clientName || client.client || '',
        description: client.description || '',
      }));

      setClientEntries(formattedClients);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const createClient = async (clientData: Omit<ClientEntryFormData, 'id'>) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client-entries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(clientData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const newClient = await response.json();

      setClientEntries(prev => [...prev, {
        ...clientData,
        id: newClient.id
      }]);

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Created',
        data: newClient
      });

      setShowClientForm(false);
      setEditingClient(null);

    } catch (error) {
      console.error('Error creating client:', error);
    }
  };

  const updateClient = async (clientData: ClientEntryFormData) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client-entries/${clientData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(clientData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const updatedClient = await response.json();

      setClientEntries(prev => prev.map(client =>
        client.id === clientData.id ? clientData : client
      ));

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Updated',
        data: updatedClient
      });

      setShowClientForm(false);
      setEditingClient(null);

    } catch (error) {
      console.error('Error updating client:', error);
    }
  };

  const deleteClient = async (clientId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client-entries/${clientId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setClientEntries(prev => prev.filter(client => client.id !== clientId));

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Deleted',
        data: { id: clientId }
      });

    } catch (error) {
      console.error('Error deleting client:', error);
    }
  };

  const handleClientSubmit = (formData: ClientEntryFormData | Omit<ClientEntryFormData, 'id'>) => {
    if ('id' in formData && formData.id) {
      updateClient(formData);
    } else {
      createClient(formData);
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
