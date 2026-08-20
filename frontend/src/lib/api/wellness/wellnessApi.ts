import { fetchGet, fetchPost, fetchDelete } from '../fetchWithRetry'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/wellness`

export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical'
export type FactorImpact = 'positive' | 'negative' | 'neutral'
export type AlertType = 'overtime' | 'weekend_work' | 'late_nights' | 'no_breaks' | 'vacation' | 'workload'

export interface RiskFactor {
  id: string
  name: string
  value: number
  threshold: number
  unit: string
  impact: FactorImpact
  description: string
}

export interface WellnessTrend {
  date: string
  score: number
  workHours: number
  overtimeHours: number
}

export interface WellnessAlert {
  id: string
  type: AlertType
  severity: RiskLevel
  message: string
  detectedAt: string
}

export interface MemberWellness {
  id: string
  name: string
  email: string
  avatar?: string
  department: string
  self: boolean
  wellnessScore: number
  previousScore: number
  riskLevel: RiskLevel
  trackedHours: number
  loggedDays: number
  riskFactors: RiskFactor[]
  trends: WellnessTrend[]
  recommendations: string[]
  alerts: WellnessAlert[]
  lastUpdated: string
}

export interface TeamWellnessStats {
  averageScore: number
  atRiskCount: number
  criticalCount: number
  healthyCount: number
  totalMembers: number
  scoreChange: number
  membersWithoutData: number
  topRiskFactors: { name: string; count: number }[]
}

export interface TeamWellnessBoard {
  members: MemberWellness[]
  stats: TeamWellnessStats
  generatedAt: string
}

export interface WorkLog {
  id: number
  teamMemberId: number
  workDate: string
  startTime: string
  endTime: string
  projectName?: string
  note?: string
  hours: number
}

export interface WorkLogInput {
  workDate: string
  startTime: string
  endTime: string
  projectName?: string
  note?: string
}

export const WELLNESS_BOARD_KEY = `${API_BASE}/team`

export async function fetchTeamWellness(): Promise<TeamWellnessBoard> {
  return fetchGet<TeamWellnessBoard>(WELLNESS_BOARD_KEY)
}

export async function fetchWorkLogs(memberId: string, from?: string, to?: string): Promise<WorkLog[]> {
  const query = new URLSearchParams()
  if (from) query.set('from', from)
  if (to) query.set('to', to)
  const suffix = query.toString() ? `?${query}` : ''
  return fetchGet<WorkLog[]>(`${API_BASE}/members/${memberId}/logs${suffix}`)
}

export async function addWorkLog(memberId: string, input: WorkLogInput): Promise<WorkLog> {
  return fetchPost<WorkLog>(`${API_BASE}/members/${memberId}/logs`, input)
}

export async function deleteWorkLog(memberId: string, logId: number): Promise<void> {
  await fetchDelete(`${API_BASE}/members/${memberId}/logs/${logId}`)
}
