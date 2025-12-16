import { useState, useEffect, useMemo } from 'react'
import { fetchTimeCategories, TimeCategoryDTO } from '@/lib/api'
import { ProjectEntry } from '@/types/ProjectEntry'
import { useData } from '@/contexts/DataProvider'
import {
  calculateOverallMetrics,
  calculateTotalHoursWorked,
  calculateAvgHourlyRate
} from '../utils'

// Converts DTO from API to local ProjectEntry format
function convertDtoToProject(dto: any): ProjectEntry {
  return {
    id: dto.id,
    name: dto.name,
    budgetHours: dto.budgetHours,
    client: dto.client,
    tasks: dto.tasks || [],
    hourlyRate: dto.hourlyRate || 0,
    team: dto.team || '',
    status: dto.status,
    timeSpent: dto.timeSpent || 0,
    lastActivity: dto.lastActivity || '',
    budgetUsed: dto.budgetUsed || 0,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt
  }
}

export function useAnalyticsData() {
  const [timeCategories, setTimeCategories] = useState<TimeCategoryDTO[]>([])
  const [categoriesLoading, setCategoriesLoading] = useState(true)

  // Get projects from shared context
  const { projects: projectDTOs, projectsLoading, projectsError } = useData()

  // Convert DTOs to ProjectEntry format
  const projects = useMemo(() => {
    return projectDTOs.map(convertDtoToProject)
  }, [projectDTOs])

  // Fetch time categories on mount
  useEffect(() => {
    async function loadTimeCategories() {
      try {
        setCategoriesLoading(true)
        const categories = await fetchTimeCategories()
        setTimeCategories(categories)
      } catch (error) {
        console.error('Failed to load time categories:', error)
      } finally {
        setCategoriesLoading(false)
      }
    }

    loadTimeCategories()
  }, [])

  // Calculate all metrics
  const overallMetrics = useMemo(() => {
    return calculateOverallMetrics(projects)
  }, [projects])

  const completedProjects = useMemo(() => {
    return projects.filter(p => p.status === 'completed').length
  }, [projects])

  const inProgressProjects = useMemo(() => {
    return projects.filter(p => p.status === 'in-progress').length
  }, [projects])

  const totalHoursWorked = useMemo(() => {
    return calculateTotalHoursWorked(projects)
  }, [projects])

  const avgHourlyRate = useMemo(() => {
    return calculateAvgHourlyRate(projects)
  }, [projects])

  return {
    // Project data
    projects,
    projectsLoading,
    projectsError,

    // Time categories
    timeCategories,
    categoriesLoading,

    // Calculated metrics
    overallMetrics,
    completedProjects,
    inProgressProjects,
    totalHoursWorked,
    avgHourlyRate
  }
}
