import React from 'react'
import { Clock, Coffee, Laptop } from 'lucide-react'
import { WORKLOAD_THRESHOLDS } from './constants'
import { TranslationKeys } from '@/app/Personalization/i18n'

export const getStatusColor = (status: string): string => {
  const statusColors: Record<string, string> = {
    active: 'bg-green-500',
    break: 'bg-yellow-500',
    offline: 'bg-gray-400'
  }
  return statusColors[status] || 'bg-gray-400'
}

export const getStatusIcon = (status: string): React.ReactNode => {
  const statusIcons: Record<string, React.ReactNode> = {
    active: <Laptop className="h-4 w-4" />,
    break: <Coffee className="h-4 w-4" />,
    offline: <Clock className="h-4 w-4" />
  }
  return statusIcons[status] || <Clock className="h-4 w-4" />
}

export const getWorkloadColor = (workload: number): string => {
  if (workload >= WORKLOAD_THRESHOLDS.HIGH) {
    return 'text-red-600 bg-red-50'
  }
  if (workload >= WORKLOAD_THRESHOLDS.MEDIUM) {
    return 'text-yellow-600 bg-yellow-50'
  }
  return 'text-green-600 bg-green-50'
}

export const calculateTotalHours = (members: Array<{ hoursToday: number }>): number => {
  return members.reduce((sum, member) => sum + member.hoursToday, 0)
}

export const getActiveMembers = (members: Array<{ status: string }>): number => {
  return members.filter(member => member.status === 'active').length
}

export const formatDate = (dateString: string): string => {
  if (!dateString) return 'Unknown'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// maps team key to translated display name
export const getTeamOfWorkDisplay = (teamOfWork: string, t: TranslationKeys): string => {
  const teamMap: Record<string, string> = {
    'backend': t.teamDashboard.teams.backend,
    'frontend': t.teamDashboard.teams.frontend,
    'product_manager': t.teamDashboard.teams.productManager,
    'design': t.teamDashboard.teams.design,
    'devops': t.teamDashboard.teams.devops,
    'qa': t.teamDashboard.teams.qa,
    'other': t.teamDashboard.teams.other,
  }
  return teamMap[teamOfWork] || teamOfWork || t.teamDashboard.memberCard.unknown
} 