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
  
  // Function to fetch clients from backend
  const fetchClients = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients`);
      if (response.ok) {
        const clientsData = await response.json();
        // Transform ClientEntryDTO to ClientEntryFormData
        const transformedClients = clientsData.map((client: any) => ({
          id: client.id,
          startTime: client.startTime,
          endTime: client.endTime,
          client: client.clientName || 'Unnamed Client',
          description: client.description || ''
        }));
        setClientEntries(transformedClients);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };
  
  const handleClientSubmit = async (data: ClientEntryFormData) => {
    try {
      console.log('Client submission started:', data);
      
      const backendData = {
        startTime: data.startTime,
        endTime: data.endTime,
        clientName: data.client,
        description: data.description,
        maxHours: 40,
        hourlyRate: 100,
        projects: "",
        team: "Default Team",
        status: "active"
      };
      
      if (data.id) {
        // Update existing client
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (response.ok) {
          // Refresh data from backend after successful update
          await fetchClients();
          setSuccessModal({
            isOpen: true,
            title: 'Client Entry Updated Successfully',
            data: { message: 'Client entry has been updated successfully' },
          });
        }
      } else {
        // Create new client
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (response.ok) {
          // Refresh data from backend after successful creation
          await fetchClients();
          setSuccessModal({
            isOpen: true,
            title: 'Client Entry Added Successfully',
            data: { message: 'Client entry has been added successfully' },
          });
        }
      }
      
      setShowClientForm(false);
      setEditingClient(null);
    } catch (error) {
      console.error('Error submitting client:', error);
    }
  };

  const handleEditClient = (client: ClientEntryFormData) => {
    setEditingClient(client);
    setShowClientForm(true);
  };

  const handleDeleteClient = async (clientId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients/${clientId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Refresh data from backend after successful deletion
        await fetchClients();
        setSuccessModal({
          isOpen: true,
          title: 'Client Entry Deleted Successfully',
          data: { message: 'Client entry has been removed from your calendar' },
        });
      }
    } catch (error) {
      console.error('Error deleting client:', error);
    }
  };

  return {
    handleClientSubmit,
    handleEditClient,
    handleDeleteClient,
    fetchClients, // Export for initial data loading
  };
} 