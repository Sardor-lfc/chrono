export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical'

export interface RiskFactor {
  id: string
  name: string
  value: number
  threshold: number
  unit: string
  impact: 'positive' | 'negative' | 'neutral'
  description: string
}

export interface WellnessTrend {
  date: string
  score: number
  workHours: number
  overtimeHours: number
}

export interface TeamMemberWellness {
  id: string
  name: string
  email: string
  avatar?: string
  department: string
  wellnessScore: number
  previousScore: number
  riskLevel: RiskLevel
  riskFactors: RiskFactor[]
  trends: WellnessTrend[]
  lastUpdated: string
  recommendations: string[]
  alerts: WellnessAlert[]
}

export interface WellnessAlert {
  id: string
  type: 'overtime' | 'weekend_work' | 'late_nights' | 'no_breaks' | 'vacation' | 'workload'
  severity: RiskLevel
  message: string
  detectedAt: string
}

export interface TeamWellnessStats {
  averageScore: number
  atRiskCount: number
  criticalCount: number
  healthyCount: number
  totalMembers: number
  scoreChange: number
  topRiskFactors: { name: string; count: number }[]
}
