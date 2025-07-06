export interface TeamMember {
  name: string | undefined
  id: string | number
  firstName: string
  email: string
  teamOfWork: string // backend, frontend, product manager, design, etc.
  dateAdded: string
  status: 'active' | 'break' | 'offline'
  currentTask: string
  hoursToday: number
  workload: number
  lastSeen?: string
  avatar?: string
}

export interface TeamMemberFormData {
  firstName: string
  email: string
  teamOfWork: string
}

export interface TeamProject {
  id: string
  name: string
  progress: number
  assignedMembers: string[]
  priority: 'high' | 'medium' | 'low'
  dueDate: string
}

export type DashboardView = 'overview' | 'workload' | 'activity' 