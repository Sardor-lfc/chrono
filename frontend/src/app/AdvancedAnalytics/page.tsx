"use client"

import React, { useState, useEffect } from 'react'
import { fetchTimeCategories, TimeCategoryDTO } from '@/lib/api'
import { ProjectEntry } from '@/types/ProjectEntry'
import { useData } from '@/contexts/DataProvider'

import PageHeader from './components/PageHeader'
import MetricsOverview from './components/MetricsOverview'
import ProfitabilityAnalysis from './components/ProfitabilityAnalysis'
import ProjectOverview from './components/ProjectOverview'
import TimeCategories from './components/TimeCategories'

interface ProjectProfitability {
  name: string
  client: string
  revenue: number
  cost: number
  profit: number
  margin: number
  status: 'in-progress' | 'completed'
  budgetHours: number
  timeSpent: number
  hourlyRate: number
}

const AdvancedAnalytics = () => {
  const [timeRange, setTimeRange] = useState('week')
  const [timeCategories, setTimeCategories] = useState<TimeCategoryDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Use shared data context instead of fetching directly
  const { projects: projectDTOs, projectsLoading, projectsError } = useData()
  const [projects, setProjects] = useState<ProjectEntry[]>([])

  // Convert DTOs to local project format when they change
  useEffect(() => {
    const convertedProjects: ProjectEntry[] = projectDTOs.map(dto => ({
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
    }))
    setProjects(convertedProjects)
  }, [projectDTOs])

  useEffect(() => {
    const loadTimeCategories = async () => {
      try {
        setIsLoading(true)
        const categories = await fetchTimeCategories()
        setTimeCategories(categories)
      } catch (error) {
        console.error('Failed to load time categories:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadTimeCategories()
  }, [])

  const calculateProfitability = (project: ProjectEntry): ProjectProfitability => {
    const budgetHours = project.budgetHours || 0
    const timeSpent = project.timeSpent || 0
    const hourlyRate = project.hourlyRate || 0
    
    const revenue = budgetHours * hourlyRate
    const cost = timeSpent * hourlyRate
    const profit = revenue - cost
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0

    return {
      name: project.name,
      client: project.client,
      revenue,
      cost,
      profit,
      margin,
      status: project.status,
      budgetHours,
      timeSpent,
      hourlyRate
    }
  }

  const calculateOverallMetrics = () => {
    const profitabilityData = projects.map(calculateProfitability)
    
    const totalRevenue = profitabilityData.reduce((sum, p) => sum + p.revenue, 0)
    const totalCost = profitabilityData.reduce((sum, p) => sum + p.cost, 0)
    const totalProfit = totalRevenue - totalCost
    const overallMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0

    return {
      totalRevenue,
      totalCost,
      totalProfit,
      overallMargin,
      projects: profitabilityData
    }
  }

  const overallMetrics = calculateOverallMetrics()
  const completedProjects = projects.filter(p => p.status === 'completed').length
  const inProgressProjects = projects.filter(p => p.status === 'in-progress').length
  const totalHoursWorked = projects.reduce((sum, p) => sum + (p.timeSpent || 0), 0)
  const avgHourlyRate = projects.length > 0 ? 
    projects.reduce((sum, p) => sum + (p.hourlyRate || 0), 0) / projects.length : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-6">
      <PageHeader 
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
      />

      <MetricsOverview 
        totalProjects={projects.length}
        inProgressProjects={inProgressProjects}
        totalHoursWorked={totalHoursWorked}
        avgHourlyRate={avgHourlyRate}
        totalProfit={overallMetrics.totalProfit}
        overallMargin={overallMetrics.overallMargin}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProfitabilityAnalysis 
            overallMetrics={overallMetrics}
            projectsLoading={projectsLoading}
            projectsError={projectsError}
            totalProjects={projects.length}
          />
        </div>

        <div className="space-y-6">
          <ProjectOverview 
            completedProjects={completedProjects}
            inProgressProjects={inProgressProjects}
            totalProjects={projects.length}
          />

          <TimeCategories 
            timeCategories={timeCategories}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  )
}

export default AdvancedAnalytics 