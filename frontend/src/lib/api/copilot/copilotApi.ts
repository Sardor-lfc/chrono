import { fetchGet } from '../fetchWithRetry'
import type { ProjectEntryDTO, TeamMemberDTO } from '@/types'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export interface TaskApiResponse {
  id: number
  taskName: string
  hoursToSpend: number
  budgetHours: number
  project: string
  team: string
  status: string
}

export interface CopilotContext {
  projects: ProjectEntryDTO[]
  tasks: TaskApiResponse[]
  team: TeamMemberDTO[]
  summary: ContextSummary
}

export interface ContextSummary {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  totalTasks: number
  inProgressTasks: number
  completedTasks: number
  totalTeamMembers: number
  activeMembers: number
  totalBudgetHours: number
  totalTimeSpent: number
}

function calculateSummary(
  projects: ProjectEntryDTO[],
  tasks: TaskApiResponse[],
  team: TeamMemberDTO[]
): ContextSummary {
  const activeProjects = projects.filter(p => p.status === 'in-progress').length
  const completedProjects = projects.filter(p => p.status === 'completed').length

  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length
  const completedTasks = tasks.filter(t => t.status === 'Completed').length

  const activeMembers = team.filter(m => m.status === 'active').length

  const totalBudgetHours = projects.reduce((sum, p) => sum + (p.budgetHours || 0), 0)
  const totalTimeSpent = projects.reduce((sum, p) => sum + (p.timeSpent || 0), 0)

  return {
    totalProjects: projects.length,
    activeProjects,
    completedProjects,
    totalTasks: tasks.length,
    inProgressTasks,
    completedTasks,
    totalTeamMembers: team.length,
    activeMembers,
    totalBudgetHours,
    totalTimeSpent
  }
}

export async function fetchCopilotContext(): Promise<CopilotContext> {
  // fetch all data in parallel for speed
  const [projects, tasks, team] = await Promise.all([
    fetchGet<ProjectEntryDTO[]>(`${API_BASE}/api/projects?paginated=false`).catch(() => []),
    fetchGet<TaskApiResponse[]>(`${API_BASE}/api/tasks`).catch(() => []),
    fetchGet<TeamMemberDTO[]>(`${API_BASE}/api/team-members?paginated=false`).catch(() => [])
  ])

  const summary = calculateSummary(projects, tasks, team)

  return { projects, tasks, team, summary }
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatResponse {
  message: string
  error?: string
}

export async function sendChatMessage(
  messages: ChatMessage[],
  context: CopilotContext
): Promise<ChatResponse> {
  const response = await fetch('/api/copilot/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, context })
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(error.message || error.error || 'Failed to get response')
  }

  return response.json()
}
