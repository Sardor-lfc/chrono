import { fetchGet, fetchPost } from '../fetchWithRetry'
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
  // tracks which fetches failed so the UI can warn the user
  warnings: string[]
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

// wraps a fetch so we get the data or a named warning, never a silent failure
async function fetchOrWarn<T>(
  url: string,
  label: string
): Promise<{ data: T; warning: string | null }> {
  try {
    const data = await fetchGet<T>(url)
    return { data, warning: null }
  } catch {
    return { data: [] as unknown as T, warning: `Failed to load ${label}` }
  }
}

export async function fetchCopilotContext(): Promise<CopilotContext> {
  const [projectsResult, tasksResult, teamResult] = await Promise.all([
    fetchOrWarn<ProjectEntryDTO[]>(`${API_BASE}/api/projects?paginated=false`, 'projects'),
    fetchOrWarn<TaskApiResponse[]>(`${API_BASE}/api/tasks`, 'tasks'),
    fetchOrWarn<TeamMemberDTO[]>(`${API_BASE}/api/team-members?paginated=false`, 'team members')
  ])

  const warnings = [projectsResult.warning, tasksResult.warning, teamResult.warning]
    .filter((w): w is string => w !== null)

  const summary = calculateSummary(projectsResult.data, tasksResult.data, teamResult.data)

  return {
    projects: projectsResult.data,
    tasks: tasksResult.data,
    team: teamResult.data,
    summary,
    warnings
  }
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface CopilotAction {
  type: string
  summary: string
  entityId?: number
}

export interface ChatResponse {
  message: string
  conversationId?: number
  error?: string
  actions?: CopilotAction[]
}

export interface ConversationDTO {
  id: number
  title: string
  createdAt: string
  updatedAt: string
  messages: MessageDTO[]
}

export interface MessageDTO {
  id: number
  role: 'user' | 'assistant'
  content: string
  createdAt: string
}

export async function sendChatMessage(
  messages: ChatMessage[],
  context: CopilotContext,
  conversationId?: number | null
): Promise<ChatResponse> {
  return fetchPost<ChatResponse>(`${API_BASE}/api/copilot/chat`, {
    messages,
    context,
    conversationId: conversationId || null
  })
}

export async function fetchConversations(): Promise<ConversationDTO[]> {
  return fetchGet<ConversationDTO[]>(`${API_BASE}/api/copilot/conversations`)
}

export async function fetchConversation(id: number): Promise<ConversationDTO> {
  return fetchGet<ConversationDTO>(`${API_BASE}/api/copilot/conversations/${id}`)
}

export async function deleteConversation(id: number): Promise<void> {
  const { fetchDelete } = await import('../fetchWithRetry')
  return fetchDelete(`${API_BASE}/api/copilot/conversations/${id}`)
}
