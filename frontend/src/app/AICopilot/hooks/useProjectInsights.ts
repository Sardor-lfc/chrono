'use client'

import { useMemo } from 'react'
import { CopilotContext } from '@/lib/api/copilot/copilotApi'
import type { ProjectRisk, TeamMemberWorkload, QuickInsight } from '../types'

export interface ProjectInsights {
  projectRisks: ProjectRisk[]
  teamWorkload: TeamMemberWorkload[]
  quickInsights: QuickInsight[]
}

function calculateRiskLevel(project: {
  budgetHours: number
  timeSpent: number
  status: string
}): 'low' | 'medium' | 'high' | 'critical' {
  if (project.status === 'completed') return 'low'

  const pct = project.budgetHours > 0
    ? (project.timeSpent / project.budgetHours) * 100
    : 0

  if (pct > 100) return 'critical'
  if (pct > 85) return 'high'
  if (pct > 70) return 'medium'
  return 'low'
}

function getRiskReason(project: {
  budgetHours: number
  timeSpent: number
  status: string
}): string {
  const pct = project.budgetHours > 0
    ? Math.round((project.timeSpent / project.budgetHours) * 100)
    : 0

  if (project.status === 'completed') return 'Completed'
  if (pct > 100) return `Over budget by ${pct - 100}%`
  if (pct > 85) return `${pct}% of budget used`
  if (pct > 70) return `Approaching budget limit (${pct}%)`
  return 'On track'
}

function getWorkloadStatus(workload: number): 'underloaded' | 'optimal' | 'overloaded' {
  if (workload > 100) return 'overloaded'
  if (workload < 50) return 'underloaded'
  return 'optimal'
}

function transformContext(context: CopilotContext) {
  const projectRisks: ProjectRisk[] = context.projects
    .filter(p => p.status === 'in-progress')
    .map(p => {
      const budgetUsedPct = p.budgetHours > 0
        ? Math.round((p.timeSpent / p.budgetHours) * 100)
        : 0

      // we don't have real deadline data, so show remaining budget hours instead
      const budgetRemaining = Math.max(0, p.budgetHours - p.timeSpent)

      return {
        projectId: String(p.id),
        projectName: p.name,
        riskLevel: calculateRiskLevel(p),
        budgetUsedPercent: budgetUsedPct,
        budgetRemainingHours: Math.round(budgetRemaining),
        blockedTasks: 0,
        reason: getRiskReason(p)
      }
    })
    .sort((a, b) => {
      const order = { critical: 0, high: 1, medium: 2, low: 3 }
      return order[a.riskLevel] - order[b.riskLevel]
    })
    .slice(0, 5)

  const teamWorkload: TeamMemberWorkload[] = context.team.map(m => ({
    id: String(m.id),
    name: m.firstName,
    // only show today's actual hours, don't fake weekly numbers
    hoursToday: m.hoursToday || 0,
    capacity: 40,
    utilizationPercent: m.workload || 0,
    currentTasks: m.currentTask ? 1 : 0,
    status: getWorkloadStatus(m.workload || 0)
  }))
    .sort((a, b) => b.utilizationPercent - a.utilizationPercent)
    .slice(0, 5)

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

// takes context from useCopilot so we don't create a second fetch cycle
export function useProjectInsights(context: CopilotContext | null): ProjectInsights {
  return useMemo(() => {
    if (!context) return { projectRisks: [], teamWorkload: [], quickInsights: [] }
    return transformContext(context)
  }, [context])
}
