export interface TeamMember {
  id: string
  name: string
  avatar: string
  status: 'active' | 'break' | 'offline'
  currentTask: string
  hoursToday: number
  workload: number
  lastSeen?: string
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