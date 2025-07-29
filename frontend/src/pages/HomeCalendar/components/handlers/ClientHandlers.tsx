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
        const response = await fetch(`http://localhost:8080/api/clients/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (response.ok) {
          const updatedClientDTO = await response.json();
          const updatedClient = {
            id: updatedClientDTO.id,
            startTime: updatedClientDTO.startTime,
            endTime: updatedClientDTO.endTime,
            client: updatedClientDTO.clientName || 'Unnamed Client',
            description: updatedClientDTO.description || ''
          };
          setClientEntries(prev => prev.map(client => 
            client.id === data.id ? updatedClient : client
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Client Entry Updated Successfully',
            data: updatedClient,
          });
        }
      } else {
        // Create new client
        const response = await fetch('http://localhost:8080/api/clients', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (response.ok) {
          const newClientDTO = await response.json();
          const newClient = {
            id: newClientDTO.id,
            startTime: newClientDTO.startTime,
            endTime: newClientDTO.endTime,
            client: newClientDTO.clientName || 'Unnamed Client',
            description: newClientDTO.description || ''
          };
          setClientEntries(prev => [...prev, newClient]);
          setSuccessModal({
            isOpen: true,
            title: 'Client Entry Added Successfully',
            data: newClient,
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
      const response = await fetch(`http://localhost:8080/api/clients/${clientId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setClientEntries(prev => prev.filter(client => client.id !== clientId));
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
  };
} 