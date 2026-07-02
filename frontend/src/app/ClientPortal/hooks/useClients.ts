import { useState, useEffect, useCallback } from 'react'
import { Client, CreateClientData, Project, ClientStatus } from '../types/Client'
import { fetchClients, createClient, updateClient, deleteClient } from '@/lib/api'
import { mapClientEntryToClient, mapCreateClientToClientEntry } from '../utils/clientMapper'

export const useClients = () => {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadClients = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const clientEntries = await fetchClients()
      const mappedClients = clientEntries.map(mapClientEntryToClient)
      setClients(mappedClients)
    } catch (err) {
      setError('Failed to load clients. Please check if the Spring Boot server is running.')
    } finally {
      setLoading(false)
    }
  }, [])

  const addClient = useCallback(async (clientData: CreateClientData): Promise<Client> => {
    setLoading(true)
    setError(null)

    try {
      const clientEntryData = mapCreateClientToClientEntry(clientData)
      const createdClientEntry = await createClient(clientEntryData)
      const newClient = mapClientEntryToClient(createdClientEntry)

      setClients(prev => [...prev, newClient])
      return newClient
    } catch (err) {
      setError('Failed to create client. Please check if the Spring Boot server is running.')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const editClient = useCallback(async (clientId: string, clientData: CreateClientData): Promise<Client> => {
    setLoading(true)
    setError(null)

    try {
      const clientEntryData = mapCreateClientToClientEntry(clientData)
      const updatedClientEntry = await updateClient(parseInt(clientId), clientEntryData)
      const updatedClient = mapClientEntryToClient(updatedClientEntry)

      setClients(prev => prev.map(c => c.id === clientId ? updatedClient : c))
      return updatedClient
    } catch (err) {
      setError('Failed to update client. Please check if the Spring Boot server is running.')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const removeClient = useCallback(async (clientId: string): Promise<void> => {
    setLoading(true)
    setError(null)

    try {
      await deleteClient(parseInt(clientId))
      setClients(prev => prev.filter(c => c.id !== clientId))
    } catch (err) {
      setError('Failed to delete client. Please check if the Spring Boot server is running.')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const toggleClientStatus = useCallback(async (client: Client): Promise<Client> => {
    const newStatus: ClientStatus = client.status === 'active' ? 'archived' : 'active'

    const clientData: CreateClientData = {
      name: client.name,
      hours: client.hours,
      hourlyRate: client.hourlyRate,
      projects: client.projects,
      team: client.team
    }

    const updatedClient = await editClient(String(client.id ?? ''), clientData)
    updatedClient.status = newStatus

    setClients(prev => prev.map(c => c.id === client.id ? updatedClient : c))
    return updatedClient
  }, [editClient])

  useEffect(() => {
    loadClients()
  }, [loadClients])

  return {
    clients,
    loading,
    error,
    loadClients,
    addClient,
    editClient,
    removeClient,
    toggleClientStatus
  }
} 