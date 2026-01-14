"use client";

import { ClientEntryFormData } from "../types";
import {
  fetchClients as apiFetchClients,
  createClient as apiCreateClient,
  updateClient as apiUpdateClient,
  deleteClient as apiDeleteClient,
} from "@/lib/api/clients/clientsApi";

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
      const clients = await apiFetchClients();

      const formattedClients = clients.map((client: any) => ({
        id: client.id,
        entryDate: client.entryDate || '',
        startTime: client.startTime || '',
        endTime: client.endTime || '',
        client: client.clientName || '',
        description: client.description || '',
        createdAt: client.createdAt,
      }));

      setClientEntries(formattedClients);
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not load clients. Please try again.' }
      });
    }
  };

  const createClient = async (clientData: Omit<ClientEntryFormData, 'id'>) => {
    try {
      const backendData = {
        clientName: clientData.client,
        startTime: clientData.startTime,
        endTime: clientData.endTime,
        description: clientData.description,
      };

      const newClient = await apiCreateClient(backendData as any);
      await fetchClients();

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Created',
        data: newClient
      });

      setShowClientForm(false);
      setEditingClient(null);
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save client. Please try again.' }
      });
    }
  };

  const updateClient = async (clientData: ClientEntryFormData) => {
    try {
      const backendData = {
        clientName: clientData.client,
        startTime: clientData.startTime,
        endTime: clientData.endTime,
        description: clientData.description,
      };

      await apiUpdateClient(clientData.id as number, backendData as any);
      await fetchClients();

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Updated',
        data: { message: 'Client entry updated successfully' }
      });

      setShowClientForm(false);
      setEditingClient(null);
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not update client. Please try again.' }
      });
    }
  };

  const deleteClient = async (clientId: number) => {
    try {
      await apiDeleteClient(clientId);
      await fetchClients();

      setSuccessModal({
        isOpen: true,
        title: 'Client Entry Deleted',
        data: { id: clientId }
      });
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not delete client. Please try again.' }
      });
    }
  };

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
