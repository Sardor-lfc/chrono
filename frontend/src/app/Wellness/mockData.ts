import { TeamMemberWellness, TeamWellnessStats, RiskLevel } from './types'

// simulates 14 days of score history, volatility controls how much it jumps around
const generateTrends = (baseScore: number, volatility: number) => {
  const trends = []
  let score = baseScore
  for (let i = 13; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    score = Math.max(20, Math.min(100, score + (Math.random() - 0.5) * volatility))
    trends.push({
      date: date.toISOString().split('T')[0],
      score: Math.round(score),
      workHours: 7 + Math.random() * 4,
      overtimeHours: Math.random() * 3
    })
  }
  return trends
}

export const mockTeamWellness: TeamMemberWellness[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@company.com',
    department: 'Engineering',
    wellnessScore: 34,
    previousScore: 52,
    riskLevel: 'critical',
    lastUpdated: new Date().toISOString(),
    riskFactors: [
      {
        id: 'rf1',
        name: 'Weekly Overtime',
        value: 18,
        threshold: 5,
        unit: 'hours',
        impact: 'negative',
        description: 'Consistently working 18+ overtime hours per week for the past 3 weeks'
      },
      {
        id: 'rf2',
        name: 'Weekend Work',
        value: 4,
        threshold: 1,
        unit: 'weekends/month',
        impact: 'negative',
        description: 'Worked every weekend this month'
      },
      {
        id: 'rf3',
        name: 'Late Night Sessions',
        value: 12,
        threshold: 3,
        unit: 'sessions/week',
        impact: 'negative',
        description: 'Frequently logging work after 9 PM'
      },
      {
        id: 'rf4',
        name: 'Vacation Days Used',
        value: 2,
        threshold: 8,
        unit: 'days (YTD)',
        impact: 'negative',
        description: 'Only 2 vacation days taken this year, 18 remaining'
      },
      {
        id: 'rf5',
        name: 'Context Switching',
        value: 24,
        threshold: 10,
        unit: 'switches/day',
        impact: 'negative',
        description: 'High task switching indicates fragmented focus time'
      }
    ],
    trends: generateTrends(34, 15),
    recommendations: [
      'Immediate 1:1 with manager recommended',
      'Redistribute 2-3 tasks to reduce workload by 30%',
      'Block calendar for no-meeting days twice per week',
      'Encourage taking minimum 3 consecutive vacation days'
    ],
    alerts: [
      {
        id: 'a1',
        type: 'overtime',
        severity: 'critical',
        message: '18 overtime hours logged this week - 260% above threshold',
        detectedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'a2',
        type: 'weekend_work',
        severity: 'high',
        message: 'Worked all 4 weekends this month',
        detectedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'a3',
        type: 'late_nights',
        severity: 'high',
        message: '12 late-night sessions detected in the past week',
        detectedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    email: 'marcus.j@company.com',
    department: 'Design',
    wellnessScore: 52,
    previousScore: 61,
    riskLevel: 'high',
    lastUpdated: new Date().toISOString(),
    riskFactors: [
      {
        id: 'rf1',
        name: 'Weekly Overtime',
        value: 12,
        threshold: 5,
        unit: 'hours',
        impact: 'negative',
        description: 'Averaging 12 overtime hours over the past 2 weeks'
      },
      {
        id: 'rf2',
        name: 'No Breaks Detected',
        value: 3,
        threshold: 1,
        unit: 'days without breaks',
        impact: 'negative',
        description: 'No lunch breaks logged for 3 consecutive days'
      },
      {
        id: 'rf3',
        name: 'Active Projects',
        value: 7,
        threshold: 4,
        unit: 'concurrent projects',
        impact: 'negative',
        description: 'Spread across too many projects simultaneously'
      }
    ],
    trends: generateTrends(52, 12),
    recommendations: [
      'Review project assignments - consider reducing to 4 active projects',
      'Set up automated break reminders',
      'Schedule weekly check-in to monitor workload'
    ],
    alerts: [
      {
        id: 'a1',
        type: 'workload',
        severity: 'high',
        message: 'Assigned to 7 active projects - 75% above recommended',
        detectedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'a2',
        type: 'no_breaks',
        severity: 'moderate',
        message: 'No breaks detected for 3 days',
        detectedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@company.com',
    department: 'Engineering',
    wellnessScore: 68,
    previousScore: 65,
    riskLevel: 'moderate',
    lastUpdated: new Date().toISOString(),
    riskFactors: [
      {
        id: 'rf1',
        name: 'Weekly Overtime',
        value: 6,
        threshold: 5,
        unit: 'hours',
        impact: 'negative',
        description: 'Slightly above overtime threshold'
      },
      {
        id: 'rf2',
        name: 'Vacation Days Used',
        value: 5,
        threshold: 8,
        unit: 'days (YTD)',
        impact: 'neutral',
        description: 'On track for vacation usage'
      }
    ],
    trends: generateTrends(68, 8),
    recommendations: [
      'Monitor overtime - slight increase detected',
      'Encourage using remaining vacation days before Q4'
    ],
    alerts: [
      {
        id: 'a1',
        type: 'overtime',
        severity: 'moderate',
        message: 'Overtime slightly above threshold',
        detectedAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: '4',
    name: 'James Park',
    email: 'james.p@company.com',
    department: 'Product',
    wellnessScore: 85,
    previousScore: 82,
    riskLevel: 'low',
    lastUpdated: new Date().toISOString(),
    riskFactors: [
      {
        id: 'rf1',
        name: 'Weekly Overtime',
        value: 2,
        threshold: 5,
        unit: 'hours',
        impact: 'positive',
        description: 'Well within healthy overtime limits'
      },
      {
        id: 'rf2',
        name: 'Break Frequency',
        value: 4,
        threshold: 3,
        unit: 'breaks/day',
        impact: 'positive',
        description: 'Taking regular breaks throughout the day'
      },
      {
        id: 'rf3',
        name: 'Vacation Days Used',
        value: 10,
        threshold: 8,
        unit: 'days (YTD)',
        impact: 'positive',
        description: 'Good vacation utilization'
      }
    ],
    trends: generateTrends(85, 5),
    recommendations: [
      'Maintain current work patterns',
      'Consider mentoring team members on work-life balance'
    ],
    alerts: []
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    email: 'lisa.t@company.com',
    department: 'Engineering',
    wellnessScore: 91,
    previousScore: 88,
    riskLevel: 'low',
    lastUpdated: new Date().toISOString(),
    riskFactors: [
      {
        id: 'rf1',
        name: 'Weekly Overtime',
        value: 1,
        threshold: 5,
        unit: 'hours',
        impact: 'positive',
        description: 'Minimal overtime - excellent time management'
      },
      {
        id: 'rf2',
        name: 'Focus Time',
        value: 6,
        threshold: 4,
        unit: 'hours/day',
        impact: 'positive',
        description: 'Maintaining excellent deep work sessions'
      }
    ],
    trends: generateTrends(91, 4),
    recommendations: [
      'Excellent wellness score - maintain current habits',
      'Could share best practices with the team'
    ],
    alerts: []
  },
  {
    id: '6',
    name: 'David Kim',
    email: 'david.k@company.com',
    department: 'Design',
    wellnessScore: 45,
    previousScore: 58,
    riskLevel: 'high',
    lastUpdated: new Date().toISOString(),
    riskFactors: [
      {
        id: 'rf1',
        name: 'Score Drop',
        value: 13,
        threshold: 10,
        unit: 'points/week',
        impact: 'negative',
        description: 'Rapid wellness score decline detected'
      },
      {
        id: 'rf2',
        name: 'Late Night Sessions',
        value: 8,
        threshold: 3,
        unit: 'sessions/week',
        impact: 'negative',
        description: 'Increasing pattern of late night work'
      },
      {
        id: 'rf3',
        name: 'Weekend Work',
        value: 2,
        threshold: 1,
        unit: 'weekends/month',
        impact: 'negative',
        description: 'Recent weekend work pattern emerging'
      }
    ],
    trends: generateTrends(45, 14),
    recommendations: [
      'Urgent: Schedule check-in to understand workload issues',
      'Review deadline pressures on current projects',
      'Consider temporary workload reduction'
    ],
    alerts: [
      {
        id: 'a1',
        type: 'late_nights',
        severity: 'high',
        message: 'Late night work increased 166% this week',
        detectedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
      }
    ]
  }
]

export const mockTeamStats: TeamWellnessStats = {
  averageScore: 62,
  atRiskCount: 2,
  criticalCount: 1,
  healthyCount: 3,
  totalMembers: 6,
  scoreChange: -4,
  topRiskFactors: [
    { name: 'Overtime Hours', count: 4 },
    { name: 'Late Night Work', count: 3 },
    { name: 'Weekend Work', count: 2 },
    { name: 'No Breaks', count: 1 }
  ]
}

export const getRiskLevelColor = (level: RiskLevel) => {
  switch (level) {
    case 'critical': return { bg: 'bg-red-500/10', text: 'text-red-500', border: 'border-red-500/30' }
    case 'high': return { bg: 'bg-orange-500/10', text: 'text-orange-500', border: 'border-orange-500/30' }
    case 'moderate': return { bg: 'bg-yellow-500/10', text: 'text-yellow-500', border: 'border-yellow-500/30' }
    case 'low': return { bg: 'bg-green-500/10', text: 'text-green-500', border: 'border-green-500/30' }
  }
}

export const getScoreColor = (score: number) => {
  if (score >= 80) return '#22c55e'
  if (score >= 60) return '#eab308'
  if (score >= 40) return '#f97316'
  return '#ef4444'
}
