import { useState, useEffect } from 'react'
import { Project } from '@/types/Client'

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/projects')
      
      if (response.ok) {
        const projectsData = await response.json()
        const transformedProjects: Project[] = projectsData.map((project: any) => ({
          id: project.id.toString(),
          name: project.name,
          description: project.description || '',
          status: project.status || 'active'
        }))
        
        setProjects(transformedProjects)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  return {
    projects,
    loading,
    fetchProjects
  }
} 