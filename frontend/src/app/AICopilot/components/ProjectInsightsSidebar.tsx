'use client'

import React from 'react'
import { ProjectRisk, TeamMemberWorkload, QuickInsight } from '../types'
import { cn } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'
import { AlertTriangle, TrendingUp, TrendingDown, Minus, Users, Calendar, Trophy, ChevronRight } from 'lucide-react'

interface Props {
  projectRisks: ProjectRisk[]
  teamWorkload: TeamMemberWorkload[]
  quickInsights: QuickInsight[]
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
}

const riskStyles = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700'
}

const workloadStyles = {
  underloaded: { bar: 'bg-blue-500', text: 'text-blue-600' },
  optimal: { bar: 'bg-green-500', text: 'text-green-600' },
  overloaded: { bar: 'bg-red-500', text: 'text-red-600' }
}

const severityStyles = {
  info: 'bg-blue-100 text-blue-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
  success: 'bg-green-100 text-green-700'
}

const insightIcons = {
  risk: AlertTriangle,
  workload: Users,
  deadline: Calendar,
  achievement: Trophy
}

function TrendIcon({ trend }: { trend?: 'up' | 'down' | 'stable' }) {
  if (trend === 'up') return <TrendingUp className="h-3 w-3 text-green-500" />
  if (trend === 'down') return <TrendingDown className="h-3 w-3 text-red-500" />
  return <Minus className="h-3 w-3 text-gray-400" />
}

export function ProjectInsightsSidebar({ projectRisks, teamWorkload, quickInsights, themeColors }: Props) {
  return (
    <div
      className="w-72 sm:w-80 border-l flex flex-col h-full overflow-hidden"
      style={{ backgroundColor: themeColors.background, borderColor: themeColors.border }}
    >
      <div className="p-4 border-b" style={{ borderColor: themeColors.border }}>
        <h2 className="font-semibold text-sm" style={{ color: themeColors.secondary }}>Live Insights</h2>
        <p className="text-xs mt-0.5" style={{ color: themeColors.secondary, opacity: 0.5 }}>Auto-updated from your data</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-2">
          <h3 className="text-xs font-medium uppercase tracking-wide" style={{ color: themeColors.secondary, opacity: 0.6 }}>
            Overview
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {quickInsights.map((insight, i) => {
              const Icon = insightIcons[insight.type]
              return (
                <div key={i} className={cn('rounded-lg p-3 flex flex-col', severityStyles[insight.severity || 'info'])}>
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4" />
                    {insight.trend && <TrendIcon trend={insight.trend} />}
                  </div>
                  <span className="text-2xl font-bold mt-1">{insight.value}</span>
                  <span className="text-xs opacity-80">{insight.title}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="p-4 border-t" style={{ borderColor: themeColors.border }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-medium uppercase tracking-wide" style={{ color: themeColors.secondary, opacity: 0.6 }}>
              Project Health
            </h3>
            <button className="text-xs hover:opacity-100 flex items-center gap-1" style={{ color: themeColors.secondary, opacity: 0.5 }}>
              View all <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-3">
            {projectRisks.map((project) => (
              <div
                key={project.projectId}
                className="rounded-lg p-3 border transition-all hover:shadow-sm cursor-pointer"
                style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border, color: themeColors.secondary }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium text-sm truncate">{project.projectName}</span>
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium shrink-0', riskStyles[project.riskLevel])}>
                    {project.riskLevel.toUpperCase()}
                  </span>
                </div>

                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ opacity: 0.6 }}>Budget Used</span>
                    <span className="font-medium">{project.budgetUsedPercent}%</span>
                  </div>
                  <Progress value={Math.min(project.budgetUsedPercent, 100)} className="h-1.5" />
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ opacity: 0.6 }}>{project.budgetRemainingHours}h remaining</span>
                    {project.blockedTasks > 0 && <span className="text-red-500">{project.blockedTasks} blocked</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t" style={{ borderColor: themeColors.border }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-medium uppercase tracking-wide" style={{ color: themeColors.secondary, opacity: 0.6 }}>
              Team Workload
            </h3>
            <button className="text-xs hover:opacity-100 flex items-center gap-1" style={{ color: themeColors.secondary, opacity: 0.5 }}>
              View all <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-3">
            {teamWorkload.map((member) => (
              <div key={member.id} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-white"
                  style={{ backgroundColor: themeColors.primary }}
                >
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium truncate" style={{ color: themeColors.secondary }}>{member.name}</span>
                    <span className={cn('text-xs font-medium', workloadStyles[member.status].text)}>
                      {member.utilizationPercent}%
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: themeColors.border }}>
                    <div
                      className={cn('h-full rounded-full transition-all', workloadStyles[member.status].bar)}
                      style={{ width: `${Math.min(member.utilizationPercent, 100)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs" style={{ color: themeColors.secondary, opacity: 0.5 }}>
                      {member.hoursToday}h today
                    </span>
                    <span className="text-xs" style={{ color: themeColors.secondary, opacity: 0.5 }}>
                      {member.currentTasks} tasks
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
