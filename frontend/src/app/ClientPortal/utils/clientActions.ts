import { Client, CreateClientData } from '../types/Client'

export const createSuccessData = (client: Client) => ({
  name: client.name,
  hourlyRate: `$${client.hourlyRate}/hr`,
  maxHours: `${client.hours}h`,
  projects: client.projects.length > 0 ? client.projects.join(', ') : 'No projects assigned',
  team: client.team || 'No team assigned'
})

export const createDeleteSuccessData = (client: Client) => ({
  name: client.name,
  message: 'Client has been permanently removed from your system'
})

export const createStatusSuccessData = (client: Client, newStatus: 'active' | 'archived') => ({
  name: client.name,
  status: newStatus,
  message: `Client has been ${newStatus === 'active' ? 'restored and is now active' : 'archived'}`
})

export const handleProjectSelect = (
  projectId: string, 
  currentProjects: string[], 
  setFormData: (updater: (prev: CreateClientData) => CreateClientData) => void
) => {
  setFormData(prev => ({
    ...prev,
    projects: prev.projects.includes(projectId)
      ? prev.projects.filter(id => id !== projectId)
      : [...prev.projects, projectId]
  }))
} 