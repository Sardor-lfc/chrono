"use client"

import React from 'react'
import { TrendingUp, TrendingDown, AlertCircle, Plus } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { MemberWellness } from '../types'
import { getRiskLevelColor, getScoreColor, getInitials, capitalize } from '../utils'
import { ALERT_TYPE_ICONS, COLORS } from '../constants'

interface WellnessCardProps {
  member: MemberWellness
  onClick: () => void
  onLogHours?: () => void
}

export default function WellnessCard({ member, onClick, onLogHours }: WellnessCardProps) {
  const { themeColors } = useTheme()
  const riskColors = getRiskLevelColor(member.riskLevel)
  const scoreChange = member.wellnessScore - member.previousScore
  const scoreColor = getScoreColor(member.wellnessScore)
  const negativeFactors = member.riskFactors.filter(f => f.impact === 'negative')
  const hasData = member.loggedDays > 0

  const borderColor = member.riskLevel === 'critical'
    ? COLORS.red
    : member.riskLevel === 'high'
      ? COLORS.orange
      : themeColors.secondary

  return (
    <div
      onClick={onClick}
      className="rounded-xl p-3 sm:p-4 md:p-5 cursor-pointer transition-all hover:shadow-lg hover:scale-[1.01]"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${hasData ? borderColor : themeColors.secondary}40`
      }}
    >
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
              <AvatarFallback
                className="font-semibold text-base sm:text-lg"
                style={{ backgroundColor: `${themeColors.primary}20`, color: themeColors.primary }}
              >
                {getInitials(member.name)}
              </AvatarFallback>
            </Avatar>
            {hasData && (
              <div
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2"
                style={{ backgroundColor: scoreColor, borderColor: themeColors.background }}
              />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold" style={{ color: getTextColor(themeColors.background) }}>
                {member.name}
              </h3>
              {member.self && (
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded-full"
                  style={{ backgroundColor: `${themeColors.primary}20`, color: themeColors.primary }}
                >
                  You
                </span>
              )}
            </div>
            <p className="text-sm" style={{ color: getSubtextColor(themeColors.background) }}>
              {member.department}
            </p>
          </div>
        </div>

        {hasData && (
          <Badge className={`${riskColors.bg} ${riskColors.text} border ${riskColors.border}`}>
            {member.riskLevel === 'critical' && <AlertCircle className="h-3 w-3 mr-1" />}
            {capitalize(member.riskLevel)}
          </Badge>
        )}
      </div>

      {!hasData ? (
        <div className="py-4 text-center">
          <p className="text-xs mb-3" style={{ color: getSubtextColor(themeColors.background) }}>
            {member.self
              ? 'Track some time this week and your score shows up here.'
              : 'No hours logged this week, so there is nothing to score.'}
          </p>
          {onLogHours && (
            <button
              onClick={(e) => { e.stopPropagation(); onLogHours() }}
              className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-md border transition-colors"
              style={{ borderColor: `${themeColors.secondary}40`, color: themeColors.primary }}
            >
              <Plus className="h-3 w-3" />
              Log hours
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: getSubtextColor(themeColors.background) }}>
                Wellness Score
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-bold" style={{ color: scoreColor }}>
                  {member.wellnessScore}
                </span>
                <div className={`flex items-center text-xs ${scoreChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {scoreChange >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  <span>{Math.abs(scoreChange)}</span>
                </div>
              </div>
            </div>
            {/* layered on top of the default Progress since it doesn't support dynamic fill color */}
            <div className="relative">
              <Progress value={member.wellnessScore} className="h-2" style={{ backgroundColor: `${themeColors.secondary}20` }} />
              <div
                className="absolute top-0 left-0 h-2 rounded-full transition-all"
                style={{ width: `${member.wellnessScore}%`, backgroundColor: scoreColor }}
              />
            </div>
            <p className="text-xs mt-1.5" style={{ color: getSubtextColor(themeColors.background) }}>
              {member.trackedHours}h over {member.loggedDays} day{member.loggedDays === 1 ? '' : 's'}
            </p>
          </div>

          {negativeFactors.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-medium mb-2" style={{ color: getSubtextColor(themeColors.background) }}>
                Risk Factors
              </p>
              <div className="flex flex-wrap gap-1">
                {negativeFactors.slice(0, 3).map(factor => (
                  <span
                    key={factor.id}
                    className="text-xs px-2 py-1 rounded-full"
                    style={{ backgroundColor: `${scoreColor}15`, color: scoreColor }}
                  >
                    {factor.name}: {factor.value}{factor.unit.includes('hours') ? 'h' : ''}
                  </span>
                ))}
              </div>
            </div>
          )}

          {member.alerts.length > 0 && (
            <div className="pt-3 border-t" style={{ borderColor: `${themeColors.secondary}20` }}>
              <div className="flex items-center gap-2">
                {member.alerts.slice(0, 2).map(alert => {
                  const Icon = ALERT_TYPE_ICONS[alert.type] || AlertCircle
                  const isCritical = alert.severity === 'critical'
                  return (
                    <div
                      key={alert.id}
                      className="flex items-center gap-1 text-xs px-2 py-1 rounded-md"
                      style={{
                        backgroundColor: isCritical ? `${COLORS.red}20` : `${COLORS.orange}20`,
                        color: isCritical ? COLORS.red : COLORS.orange,
                      }}
                    >
                      <Icon className="h-3 w-3" />
                      <span className="truncate max-w-[120px]">{alert.type.replace('_', ' ')}</span>
                    </div>
                  )
                })}
                {member.alerts.length > 2 && (
                  <span className="text-xs" style={{ color: getSubtextColor(themeColors.background) }}>
                    +{member.alerts.length - 2} more
                  </span>
                )}
              </div>
            </div>
          )}

          {member.riskLevel === 'low' && member.alerts.length === 0 && (
            <div className="pt-3 border-t text-center" style={{ borderColor: `${themeColors.secondary}20` }}>
              <span className="text-xs text-green-500">Healthy work patterns this week</span>
            </div>
          )}
        </>
      )}
    </div>
  )
}
