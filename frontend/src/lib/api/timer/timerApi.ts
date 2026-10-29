import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/timer`

export interface RunningTimer {
  id: number
  startedAt: string
  elapsedSeconds: number
  category: string
  projectName?: string
  clientName?: string
  description?: string
  billable: boolean
  rate?: number
}

export interface StartTimerInput {
  category: string
  projectName?: string
  clientName?: string
  description?: string
  billable?: boolean
  replaceRunning?: boolean
}

export interface StoppedTimer {
  activityId: number
  category: string
  projectName?: string
  entryDate: string
  startTime: string
  endTime: string
  billable: boolean
  durationHours: number
  message: string
}

// the backend answers 204 when nothing is running, which parses through as null
export async function fetchCurrentTimer(): Promise<RunningTimer | null> {
  const timer = await fetchGet<RunningTimer | null>(`${API_BASE}/current`, { showToast: false })
  return timer ?? null
}

export async function startTimer(input: StartTimerInput): Promise<RunningTimer> {
  return fetchPost<RunningTimer>(`${API_BASE}/start`, input)
}

export async function updateTimer(input: Partial<StartTimerInput>): Promise<RunningTimer> {
  return fetchPut<RunningTimer>(`${API_BASE}/current`, input)
}

export async function stopTimer(stoppedAt?: Date): Promise<StoppedTimer> {
  return fetchPost<StoppedTimer>(`${API_BASE}/stop`, stoppedAt ? { stoppedAt: stoppedAt.toISOString() } : {})
}

export async function discardTimer(): Promise<{ message: string }> {
  return fetchDelete<{ message: string }>(`${API_BASE}/current`)
}
