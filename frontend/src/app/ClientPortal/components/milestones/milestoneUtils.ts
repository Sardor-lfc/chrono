// milestone status helpers
import type { MilestoneStatus } from '@/types/milestone'

export function getStatusBadgeClass(status: MilestoneStatus): string {
  const styles: Record<MilestoneStatus, string> = {
    COMPLETED: 'bg-green-100 text-green-700 border-green-300',
    PENDING: 'bg-blue-100 text-blue-700 border-blue-300',
    OVERDUE: 'bg-red-100 text-red-700 border-red-300',
    UPCOMING: 'bg-gray-100 text-gray-700 border-gray-300',
  }
  return styles[status] || styles.UPCOMING
}

export function getStatusCircleClass(status: MilestoneStatus): string {
  const styles: Record<MilestoneStatus, string> = {
    COMPLETED: 'border-green-500 bg-green-50',
    PENDING: 'border-blue-500 bg-blue-50',
    OVERDUE: 'border-red-500 bg-red-50',
    UPCOMING: 'border-gray-300 bg-white',
  }
  return styles[status] || styles.UPCOMING
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function getDaysLabel(days: number): string {
  if (days < 0) return `${Math.abs(days)} days overdue`
  return `${days} days left`
}
