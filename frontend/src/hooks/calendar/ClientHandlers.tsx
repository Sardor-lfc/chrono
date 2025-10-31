"use client";

import { ClientEntryFormData } from "@/types/calendar-types";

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

  // Fetch clients from backend
  const fetchClients = async () => {
    try {
      console.log('Fetching clients from backend...');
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
      console.log('Fetched clients:', clients);

      // Ensure clients is an array
      if (!Array.isArray(clients)) {
        console.warn('Clients response is not an array:', clients);
        setClientEntries([]);
        return;
      }

      // Convert backend data to frontend format
      const formattedClients = clients.map((client: any) => ({
        id: client.id,
        clientName: client.clientName,
        contactPerson: client.contactPerson,
        email: client.email,
        phone: client.phone,
        startTime: client.startTime,
        endTime: client.endTime,
        date: client.date,
        description: client.description,
        status: client.status,
        priority: client.priority,
        billableRate: client.billableRate,
        projectType: client.projectType,
        location: client.location,
        meetingType: client.meetingType,
        followUpRequired: client.followUpRequired,
        attachments: client.attachments || [],
        tags: client.tags || []
      }));
      
      setClientEntries(formattedClients);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  // Create new client
  const createClient = async (clientData: Omit<ClientEntryFormData, 'id'>) => {
    try {
      console.log('Creating client:', clientData);
      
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
      console.log('Created client:', newClient);
      
      // Add to local state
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

  // Update existing client
  const updateClient = async (clientData: ClientEntryFormData) => {
    try {
      console.log('Updating client:', clientData);
      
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
      console.log('Updated client:', updatedClient);
      
      // Update local state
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

  // Delete client
  const deleteClient = async (clientId: number) => {
    try {
      console.log('Deleting client:', clientId);
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client-entries/${clientId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log('Deleted client:', clientId);
      
      // Remove from local state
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

  // Handle form submission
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