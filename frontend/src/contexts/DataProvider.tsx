"use client"

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { fetchClients, fetchProjects, fetchTeamMembers } from '@/lib/api'
import { ClientEntryDTO, ProjectEntryDTO, TeamMemberDTO } from '@/lib/api/shared/types'

interface DataContextType {
  // Clients
  clients: ClientEntryDTO[]
  clientsLoading: boolean
  clientsError: string | null
  refreshClients: () => Promise<void>

  // Projects
  projects: ProjectEntryDTO[]
  projectsLoading: boolean
  projectsError: string | null
  refreshProjects: () => Promise<void>

  // Team Members
  teamMembers: TeamMemberDTO[]
  teamMembersLoading: boolean
  teamMembersError: string | null
  refreshTeamMembers: () => Promise<void>

  // Refresh all data
  refreshAll: () => Promise<void>
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export const useData = () => {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

interface DataProviderProps {
  children: React.ReactNode
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  // Clients state
  const [clients, setClients] = useState<ClientEntryDTO[]>([])
  const [clientsLoading, setClientsLoading] = useState(false)
  const [clientsError, setClientsError] = useState<string | null>(null)

  // Projects state
  const [projects, setProjects] = useState<ProjectEntryDTO[]>([])
  const [projectsLoading, setProjectsLoading] = useState(false)
  const [projectsError, setProjectsError] = useState<string | null>(null)

  // Team Members state
  const [teamMembers, setTeamMembers] = useState<TeamMemberDTO[]>([])
  const [teamMembersLoading, setTeamMembersLoading] = useState(false)
  const [teamMembersError, setTeamMembersError] = useState<string | null>(null)

  // Fetch clients
  const refreshClients = useCallback(async () => {
    try {
      setClientsLoading(true)
      setClientsError(null)
      const data = await fetchClients()
      setClients(data)
    } catch (err) {
      console.error('Error fetching clients:', err)
      setClientsError(err instanceof Error ? err.message : 'Failed to fetch clients')
    } finally {
      setClientsLoading(false)
    }
  }, [])

  // Fetch projects
  const refreshProjects = useCallback(async () => {
    try {
      setProjectsLoading(true)
      setProjectsError(null)
      const data = await fetchProjects()
      setProjects(data)
    } catch (err) {
      console.error('Error fetching projects:', err)
      setProjectsError(err instanceof Error ? err.message : 'Failed to fetch projects')
    } finally {
      setProjectsLoading(false)
    }
  }, [])

  // Fetch team members
  const refreshTeamMembers = useCallback(async () => {
    try {
      setTeamMembersLoading(true)
      setTeamMembersError(null)
      const data = await fetchTeamMembers()
      setTeamMembers(data)
    } catch (err) {
      console.error('Error fetching team members:', err)
      setTeamMembersError(err instanceof Error ? err.message : 'Failed to fetch team members')
    } finally {
      setTeamMembersLoading(false)
    }
  }, [])

  // Refresh all data at once
  const refreshAll = useCallback(async () => {
    await Promise.all([
      refreshClients(),
      refreshProjects(),
      refreshTeamMembers()
    ])
  }, [refreshClients, refreshProjects, refreshTeamMembers])

  // Initial data load
  useEffect(() => {
    refreshAll()
  }, [])

  const value: DataContextType = {
    clients,
    clientsLoading,
    clientsError,
    refreshClients,

    projects,
    projectsLoading,
    projectsError,
    refreshProjects,

    teamMembers,
    teamMembersLoading,
    teamMembersError,
    refreshTeamMembers,

    refreshAll
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}
