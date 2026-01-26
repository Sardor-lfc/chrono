'use client'

import { useState, useEffect } from 'react'
import { fetchCopilotContext, CopilotContext } from '@/lib/api/copilot/copilotApi'
import type { ProjectRisk, TeamMemberWorkload, QuickInsight } from '../types'

export interface ProjectInsights {
  projectRisks: ProjectRisk[]
  teamWorkload: TeamMemberWorkload[]
  quickInsights: QuickInsight[]
  isLoading: boolean
  error: string | null
}

function calculateRiskLevel(project: {
  budgetHours: number
  timeSpent: number
  status: string
}): 'low' | 'medium' | 'high' | 'critical' {
  if (project.status === 'completed') return 'low'

  const budgetUsedPercent = project.budgetHours > 0
    ? (project.timeSpent / project.budgetHours) * 100
    : 0

  if (budgetUsedPercent > 100) return 'critical'
  if (budgetUsedPercent > 85) return 'high'
  if (budgetUsedPercent > 70) return 'medium'
  return 'low'
}

function getRiskReason(project: {
  budgetHours: number
  timeSpent: number
  status: string
}): string {
  const budgetUsedPercent = project.budgetHours > 0
    ? Math.round((project.timeSpent / project.budgetHours) * 100)
    : 0

  if (project.status === 'completed') return 'Completed'
  if (budgetUsedPercent > 100) return `Over budget by ${budgetUsedPercent - 100}%`
  if (budgetUsedPercent > 85) return `${budgetUsedPercent}% of budget used`
  if (budgetUsedPercent > 70) return `Approaching budget limit (${budgetUsedPercent}%)`
  return 'On track'
}

function getWorkloadStatus(workload: number): 'underloaded' | 'optimal' | 'overloaded' {
  if (workload > 100) return 'overloaded'
  if (workload < 50) return 'underloaded'
  return 'optimal'
}

function transformContext(context: CopilotContext): Omit<ProjectInsights, 'isLoading' | 'error'> {
  // transform projects to risks
  const projectRisks: ProjectRisk[] = context.projects
    .filter(p => p.status === 'in-progress')
    .map(p => {
      const budgetUsedPercent = p.budgetHours > 0
        ? Math.round((p.timeSpent / p.budgetHours) * 100)
        : 0

      // estimate days until deadline (fake it based on budget remaining)
      const budgetRemaining = Math.max(0, p.budgetHours - p.timeSpent)
      const daysEstimate = Math.max(1, Math.round(budgetRemaining / 8))

      return {
        projectId: String(p.id),
        projectName: p.name,
        riskLevel: calculateRiskLevel(p),
        daysUntilDeadline: daysEstimate,
        completionPercentage: budgetUsedPercent,
        blockedTasks: 0, // we don't track blocked status in current schema
        reason: getRiskReason(p)
      }
    })
    .sort((a, b) => {
      const riskOrder = { critical: 0, high: 1, medium: 2, low: 3 }
      return riskOrder[a.riskLevel] - riskOrder[b.riskLevel]
    })
    .slice(0, 5)

  // transform team members to workload
  const teamWorkload: TeamMemberWorkload[] = context.team.map(m => ({
    id: String(m.id),
    name: m.firstName,
    hoursThisWeek: m.hoursToday ? m.hoursToday * 5 : 0, // estimate weekly from daily
    capacity: 40,
    utilizationPercent: m.workload || 0,
    currentTasks: m.currentTask ? 1 : 0,
    status: getWorkloadStatus(m.workload || 0)
  }))
    .sort((a, b) => b.utilizationPercent - a.utilizationPercent)
    .slice(0, 5)

  // build quick insights
  const atRiskCount = projectRisks.filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical').length
  const overloadedCount = teamWorkload.filter(m => m.status === 'overloaded').length

  const quickInsights: QuickInsight[] = [
    {
      type: 'risk',
      title: 'At-Risk Projects',
      value: atRiskCount,
      severity: atRiskCount > 0 ? 'warning' : 'success'
    },
    {
      type: 'workload',
      title: 'Overloaded Members',
      value: overloadedCount,
      severity: overloadedCount > 0 ? 'danger' : 'success'
    },
    {
      type: 'deadline',
      title: 'Active Projects',
      value: context.summary.activeProjects,
      severity: 'info'
    },
    {
      type: 'achievement',
      title: 'Tasks Completed',
      value: context.summary.completedTasks,
      trend: 'up',
      severity: 'success'
    }
  ]

  return { projectRisks, teamWorkload, quickInsights }
}

export function useProjectInsights(): ProjectInsights {
  const [state, setState] = useState<ProjectInsights>({
    projectRisks: [],
    teamWorkload: [],
    quickInsights: [],
    isLoading: true,
    error: null
  })

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const context = await fetchCopilotContext()
        if (cancelled) return

        const insights = transformContext(context)
        setState({
          ...insights,
          isLoading: false,
          error: null
        })
      } catch (err) {
        if (cancelled) return
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: err instanceof Error ? err.message : 'Failed to load insights'
        }))
      }
    }

    load()

    // refresh every 30 seconds
    const interval = setInterval(load, 30000)

    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [])

  return state
}
