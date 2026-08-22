"use client"

import React from 'react'
import { AlertTriangle, TrendingDown, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { MemberWellness, TeamWellnessStats } from '../types'
import { RISK_FACTOR_ICONS, COLORS } from '../constants'
import { sumFactor } from '../utils'

interface RiskFactorsSidebarProps {
  stats: TeamWellnessStats
  members: MemberWellness[]
}

// ranked bar colors: top factor is red, second orange, rest yellow
const barColors = [COLORS.red, COLORS.orange, COLORS.yellow]

export default function RiskFactorsSidebar({ stats, members }: RiskFactorsSidebarProps) {
  const { themeColors } = useTheme()
  const subtext = getSubtextColor(themeColors.background)
  const text = getTextColor(themeColors.background)
  const border = `${themeColors.secondary}30`

  const scored = members.filter(m => m.loggedDays > 0)

  // Math.max of an empty list gives back -Infinity and that blows up every bar width
  const maxCount = stats.topRiskFactors.length
    ? Math.max(...stats.topRiskFactors.map(f => f.count))
    : 0

  const totals = [
    { label: 'Overtime logged', value: `${Math.round(sumFactor(scored, 'overtime'))}h`, color: COLORS.orange },
    { label: 'Weekend days worked', value: `${sumFactor(scored, 'weekend')}`, color: COLORS.red },
    { label: 'Sessions past 9 PM', value: `${sumFactor(scored, 'late-nights')}`, color: COLORS.yellow },
  ]

  const falling = scored
    .map(m => ({ member: m, drop: m.previousScore - m.wellnessScore }))
    .filter(entry => entry.drop > 0)
    .sort((a, b) => b.drop - a.drop)
    .slice(0, 3)

  return (
    <div className="space-y-4">
      <Card style={{ backgroundColor: themeColors.background, borderColor: border }}>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2" style={{ color: text }}>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
            Top Risk Factors
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {stats.topRiskFactors.length === 0 && (
            <p className="text-sm" style={{ color: subtext }}>
              Nothing over the limit this week.
            </p>
          )}

          {stats.topRiskFactors.map((factor, i) => {
            const Icon = RISK_FACTOR_ICONS[factor.name] || AlertTriangle
            const color = barColors[i] ?? COLORS.yellow
            const percentage = maxCount ? (factor.count / maxCount) * 100 : 0

            return (
              <div key={factor.name}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4" style={{ color }} />
                    <span className="text-sm" style={{ color: text }}>{factor.name}</span>
                  </div>
                  <span className="text-sm font-medium" style={{ color: subtext }}>
                    {factor.count} {factor.count === 1 ? 'member' : 'members'}
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: `${themeColors.secondary}20` }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${percentage}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      <Card style={{ backgroundColor: themeColors.background, borderColor: border }}>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2" style={{ color: text }}>
            <Activity className="h-4 w-4" style={{ color: themeColors.primary }} />
            This Week
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {totals.map(total => (
            <div key={total.label} className="flex items-baseline justify-between">
              <span className="text-xs" style={{ color: subtext }}>{total.label}</span>
              <span className="text-lg font-bold" style={{ color: total.color }}>{total.value}</span>
            </div>
          ))}

          {stats.membersWithoutData > 0 && (
            <p className="text-xs pt-2 border-t" style={{ color: subtext, borderColor: border }}>
              {stats.membersWithoutData} of {stats.totalMembers} have no hours logged, so they are
              left out of the team average.
            </p>
          )}
        </CardContent>
      </Card>

      {falling.length > 0 && (
        <Card style={{ backgroundColor: `${COLORS.red}08`, borderColor: `${COLORS.red}30` }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2" style={{ color: COLORS.red }}>
              <TrendingDown className="h-4 w-4" />
              Falling Fastest
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {falling.map(({ member, drop }) => (
              <div key={member.id} className="flex items-center justify-between">
                <span className="text-sm truncate" style={{ color: text }}>{member.name}</span>
                <span className="text-sm font-medium" style={{ color: COLORS.red }}>
                  -{drop} pts
                </span>
              </div>
            ))}
            <p className="text-xs pt-1" style={{ color: subtext }}>
              Compared with the same seven days a week earlier.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
