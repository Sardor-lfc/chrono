import React from 'react'
import { Clock, Coffee, Laptop } from 'lucide-react'

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'active':
      return 'bg-green-500'
    case 'break':
      return 'bg-yellow-500'
    case 'offline':
      return 'bg-gray-400'
    default:
      return 'bg-gray-400'
  }
}

export const getStatusIcon = (status: string): React.ReactNode => {
  switch (status) {
    case 'active':
      return <Laptop className="h-4 w-4" />
    case 'break':
      return <Coffee className="h-4 w-4" />
    case 'offline':
      return <Clock className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

export const getWorkloadColor = (workload: number): string => {
  if (workload >= 90) return 'text-red-600 bg-red-50'
  if (workload >= 75) return 'text-yellow-600 bg-yellow-50'
  return 'text-green-600 bg-green-50'
}

export const calculateTotalHours = (members: Array<{ hoursToday: number }>): number => {
  return members.reduce((sum, member) => sum + member.hoursToday, 0)
}

export const getActiveMembers = (members: Array<{ status: string }>): number => {
  return members.filter(member => member.status === 'active').length
} 