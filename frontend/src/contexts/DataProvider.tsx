"use client"

import React, { createContext, useContext, useCallback, useMemo } from 'react'
import useSWR from 'swr'
import { API_KEYS, fetcher } from '@/lib/swr-config'
import type { ClientEntryDTO, ProjectEntryDTO, TeamMemberDTO } from '@/types'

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
  // Use SWR hooks for automatic caching and deduplication
  // These hooks will only fetch once and cache the result
  // Multiple components can use the same data without refetching

  const {
    data: clients = [],
    error: clientsError,
    isLoading: clientsLoading,
    mutate: mutateClients,
  } = useSWR<ClientEntryDTO[]>(API_KEYS.CLIENTS, fetcher, {
    dedupingInterval: 60000, // Cache for 60 seconds
    revalidateOnFocus: false, // Don't refetch on tab focus
  })

  const {
    data: projects = [],
    error: projectsError,
    isLoading: projectsLoading,
    mutate: mutateProjects,
  } = useSWR<ProjectEntryDTO[]>(API_KEYS.PROJECTS, fetcher, {
    dedupingInterval: 60000,
    revalidateOnFocus: false,
  })

  const {
    data: teamMembers = [],
    error: teamMembersError,
    isLoading: teamMembersLoading,
    mutate: mutateTeamMembers,
  } = useSWR<TeamMemberDTO[]>(API_KEYS.TEAM_MEMBERS, fetcher, {
    dedupingInterval: 60000,
    revalidateOnFocus: false,
  })

  // Refresh functions now use SWR's mutate for cache invalidation
  const refreshClients = useCallback(async () => {
    await mutateClients()
  }, [mutateClients])

  const refreshProjects = useCallback(async () => {
    await mutateProjects()
  }, [mutateProjects])

  const refreshTeamMembers = useCallback(async () => {
    await mutateTeamMembers()
  }, [mutateTeamMembers])

  // Refresh all data by invalidating all caches
  const refreshAll = useCallback(async () => {
    await Promise.all([
      mutateClients(),
      mutateProjects(),
      mutateTeamMembers()
    ])
  }, [mutateClients, mutateProjects, mutateTeamMembers])

  const value = useMemo<DataContextType>(() => ({
    clients,
    clientsLoading,
    clientsError: clientsError?.message || null,
    refreshClients,

    projects,
    projectsLoading,
    projectsError: projectsError?.message || null,
    refreshProjects,

    teamMembers,
    teamMembersLoading,
    teamMembersError: teamMembersError?.message || null,
    refreshTeamMembers,

    refreshAll
  }), [
    clients, clientsLoading, clientsError, refreshClients,
    projects, projectsLoading, projectsError, refreshProjects,
    teamMembers, teamMembersLoading, teamMembersError, refreshTeamMembers,
    refreshAll
  ])

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}
