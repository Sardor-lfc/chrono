import { useState, useMemo } from 'react'
import { Client } from '../types/Client'

export const useClientFilters = (clients: Client[]) => {
  const [activeTab, setActiveTab] = useState<'active' | 'archived'>('active')

  const { activeClients, archivedClients, filteredClients } = useMemo(() => {
    // Separate clients by status
    const active = clients.filter(client => client.status === 'active')
    const archived = clients.filter(client => client.status === 'archived')
    
    // Get current tab's clients (no search filtering)
    const filtered = activeTab === 'active' ? active : archived
    
    return {
      activeClients: active,
      archivedClients: archived,
      filteredClients: filtered
    }
  }, [clients, activeTab])

  return {
    activeTab,
    setActiveTab,
    activeClients,
    archivedClients,
    filteredClients,
    activeCount: activeClients.length,
    archivedCount: archivedClients.length
  }
} 