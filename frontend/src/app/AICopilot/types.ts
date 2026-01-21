export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isStreaming?: boolean
}

export interface ProjectRisk {
  projectId: string
  projectName: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  daysUntilDeadline: number
  completionPercentage: number
  blockedTasks: number
  reason: string
}

export interface TeamMemberWorkload {
  id: string
  name: string
  avatar?: string
  hoursThisWeek: number
  capacity: number
  utilizationPercent: number
  currentTasks: number
  status: 'underloaded' | 'optimal' | 'overloaded'
}

export interface QuickInsight {
  type: 'risk' | 'workload' | 'deadline' | 'achievement'
  title: string
  value: string | number
  trend?: 'up' | 'down' | 'stable'
  severity?: 'info' | 'warning' | 'danger' | 'success'
}

export interface SuggestedQuestion {
  id: string
  text: string
  category: 'projects' | 'team' | 'tasks' | 'analytics'
  icon: string
}
