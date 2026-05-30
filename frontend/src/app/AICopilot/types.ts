export interface AgentAction {
  type: string
  summary: string
  entityId?: number
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isStreaming?: boolean
  actions?: AgentAction[]
}

export interface ProjectRisk {
  projectId: string
  projectName: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  budgetUsedPercent: number
  budgetRemainingHours: number
  blockedTasks: number
  reason: string
}

export interface TeamMemberWorkload {
  id: string
  name: string
  avatar?: string
  hoursToday: number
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
