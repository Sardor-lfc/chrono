import { useState, useEffect } from 'react'
import { Project } from '../types'
import { ProjectEntry } from '@/types/ProjectEntry'
import { fetchProjects } from '@/lib/api/projects/projectsApi'
import { mapProjectEntriesToProjects } from '../utils/projectMapper'

export const useClientProjects = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProjectsData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const projectEntries: ProjectEntry[] = await fetchProjects()
      const transformedProjects: Project[] = mapProjectEntriesToProjects(projectEntries)
      
      setProjects(transformedProjects)
    } catch (error) {
      console.error('Error fetching projects:', error)
      setError(error instanceof Error ? error.message : 'Failed to fetch projects')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjectsData()
  }, [])

  return {
    projects,
    loading,
    error,
    fetchProjects: fetchProjectsData,
    refreshProjects: fetchProjectsData
  }
} 