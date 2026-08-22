import { MemberWellness, RiskLevel } from './types'
import { COLORS } from './constants'

export const getRiskLevelColor = (level: RiskLevel) => {
  switch (level) {
    case 'critical': return { bg: 'bg-red-500/10', text: 'text-red-500', border: 'border-red-500/30' }
    case 'high': return { bg: 'bg-orange-500/10', text: 'text-orange-500', border: 'border-orange-500/30' }
    case 'moderate': return { bg: 'bg-yellow-500/10', text: 'text-yellow-500', border: 'border-yellow-500/30' }
    case 'low': return { bg: 'bg-green-500/10', text: 'text-green-500', border: 'border-green-500/30' }
  }
}

export const getScoreColor = (score: number) => {
  if (score >= 80) return COLORS.green
  if (score >= 60) return COLORS.yellow
  if (score >= 40) return COLORS.orange
  return COLORS.red
}

export const getInitials = (name: string) =>
  name.split(' ').map(n => n[0]).join('')

export const capitalize = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1)

// factor ids come from the backend scorer and dont change, so lookng one up by id is safe
export const factorValue = (member: MemberWellness, id: string) =>
  member.riskFactors.find(f => f.id === id)?.value ?? 0

export const sumFactor = (members: MemberWellness[], id: string) =>
  members.reduce((total, m) => total + factorValue(m, id), 0)
