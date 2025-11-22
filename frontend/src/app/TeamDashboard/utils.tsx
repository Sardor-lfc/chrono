import React from 'react'
import { Clock, Coffee, Laptop } from 'lucide-react'
import { WORKLOAD_THRESHOLDS, TEAM_WORK_DISPLAY_MAP } from './constants'

// Returns background color class for member status indicator
export const getStatusColor = (status: string): string => {
  const statusColors: Record<string, string> = {
    active: 'bg-green-500',
    break: 'bg-yellow-500',
    offline: 'bg-gray-400'
  }

  return statusColors[status] || 'bg-gray-400'
}

// Returns icon component for member status
export const getStatusIcon = (status: string): React.ReactNode => {
  const statusIcons: Record<string, React.ReactNode> = {
    active: <Laptop className="h-4 w-4" />,
    break: <Coffee className="h-4 w-4" />,
    offline: <Clock className="h-4 w-4" />
  }

  return statusIcons[status] || <Clock className="h-4 w-4" />
}

// Returns color classes for workload indicator based on percentage
export const getWorkloadColor = (workload: number): string => {
  if (workload >= WORKLOAD_THRESHOLDS.HIGH) {
    return 'text-red-600 bg-red-50'
  }
  if (workload >= WORKLOAD_THRESHOLDS.MEDIUM) {
    return 'text-yellow-600 bg-yellow-50'
  }
  return 'text-green-600 bg-green-50'
}

// Calculates total hours worked by all team members today
export const calculateTotalHours = (members: Array<{ hoursToday: number }>): number => {
  return members.reduce((sum, member) => sum + member.hoursToday, 0)
}

// Counts how many team members are currently active
export const getActiveMembers = (members: Array<{ status: string }>): number => {
  return members.filter(member => member.status === 'active').length
}

// Formats date string to readable format
export const formatDate = (dateString: string): string => {
  if (!dateString) return 'Unknown'

  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Gets display name for team of work
export const getTeamOfWorkDisplay = (teamOfWork: string): string => {
  return TEAM_WORK_DISPLAY_MAP[teamOfWork] || teamOfWork || 'Unknown'
} 