import { useState, useEffect, useMemo } from 'react'
import { Client, ClientStatus } from '@/types/Client'

export const useClientFilters = (clients: Client[]) => {
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'all'>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredClients = useMemo(() => {
    let filtered = clients
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(client => client.status === statusFilter)
    }
    
    if (searchTerm) {
      filtered = filtered.filter(client => 
        client.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    return filtered
  }, [clients, statusFilter, searchTerm])

  return {
    statusFilter,
    setStatusFilter,
    searchTerm,
    setSearchTerm,
    filteredClients
  }
} 