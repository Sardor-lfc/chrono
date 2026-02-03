import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export interface DailyPlanBlock {
  id?: number
  taskId?: number | null
  taskName: string
  project: string
  startTime: string
  endTime: string
  estimatedHours: number
  priority: 'high' | 'medium' | 'low'
  reason: string
  sortOrder: number
}

export interface DailyPlan {
  id?: number
  userId?: string
  planDate?: string
  summary: string
  totalPlannedHours: number
  status?: string
  createdAt?: string
  updatedAt?: string
  blocks: DailyPlanBlock[]
}

export interface PlanContext {
  tasks: any[]
  projects: any[]
  team: any[]
}

export async function fetchPlanContext(): Promise<PlanContext> {
  return fetchGet<PlanContext>(`${API_BASE}/api/daily-plans/context`)
}

export async function generatePlan(context: PlanContext): Promise<DailyPlan> {
  const res = await fetch('/api/daily-plan/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(context)
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Failed to generate plan' }))
    throw new Error(err.error || err.message || 'Failed to generate plan')
  }
  return res.json()
}

export async function savePlan(plan: DailyPlan): Promise<DailyPlan> {
  return fetchPost<DailyPlan>(`${API_BASE}/api/daily-plans`, plan)
}

export async function fetchTodaysPlan(date: string): Promise<DailyPlan | null> {
  return fetchGet<DailyPlan | null>(`${API_BASE}/api/daily-plans?date=${date}`)
}

export async function updatePlan(id: number, plan: Partial<DailyPlan>): Promise<DailyPlan> {
  return fetchPut<DailyPlan>(`${API_BASE}/api/daily-plans/${id}`, plan)
}

export async function deletePlan(id: number): Promise<void> {
  return fetchDelete<void>(`${API_BASE}/api/daily-plans/${id}`)
}
