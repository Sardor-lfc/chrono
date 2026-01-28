"use client"

import React from 'react'
import { TrendingUp, TrendingDown, AlertCircle, Clock, Calendar, Moon, Coffee } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { TeamMemberWellness } from '../types'
import { getRiskLevelColor, getScoreColor } from '../mockData'

interface WellnessCardProps {
  member: TeamMemberWellness
  onClick: () => void
}

// maps alert types to their icons
const alertTypeIcons: Record<string, typeof Clock> = {
  overtime: Clock,
  weekend_work: Calendar,
  late_nights: Moon,
  no_breaks: Coffee,
  vacation: Calendar,
  workload: AlertCircle
}

export default function WellnessCard({ member, onClick }: WellnessCardProps) {
  const { themeColors } = useTheme()
  const riskColors = getRiskLevelColor(member.riskLevel)
  const scoreChange = member.wellnessScore - member.previousScore
  const scoreColor = getScoreColor(member.wellnessScore)

  return (
    <div
      onClick={onClick}
      className="rounded-xl p-5 cursor-pointer transition-all hover:shadow-lg hover:scale-[1.01]"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${member.riskLevel === 'critical' ? '#ef4444' : member.riskLevel === 'high' ? '#f97316' : themeColors.secondary}40`
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-12 w-12">
              <AvatarFallback
                className="font-semibold text-lg"
                style={{
                  backgroundColor: `${themeColors.primary}20`,
                  color: themeColors.primary
                }}
              >
                {member.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div
              className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2`}
              style={{
                backgroundColor: scoreColor,
                borderColor: themeColors.background
              }}
            />
          </div>
          <div>
            <h3
              className="font-semibold"
              style={{ color: getTextColor(themeColors.background) }}
            >
              {member.name}
            </h3>
            <p
              className="text-sm"
              style={{ color: getSubtextColor(themeColors.background) }}
            >
              {member.department}
            </p>
          </div>
        </div>

        <Badge
          className={`${riskColors.bg} ${riskColors.text} border ${riskColors.border}`}
        >
          {member.riskLevel === 'critical' && <AlertCircle className="h-3 w-3 mr-1" />}
          {member.riskLevel.charAt(0).toUpperCase() + member.riskLevel.slice(1)}
        </Badge>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-sm font-medium"
            style={{ color: getSubtextColor(themeColors.background) }}
          >
            Wellness Score
          </span>
          <div className="flex items-center gap-2">
            <span
              className="text-2xl font-bold"
              style={{ color: scoreColor }}
            >
              {member.wellnessScore}
            </span>
            <div className={`flex items-center text-xs ${scoreChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {scoreChange >= 0 ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              <span>{Math.abs(scoreChange)}</span>
            </div>
          </div>
        </div>
        {/* custom progress bar since the default one doesn't support dynamic colors */}
        <div className="relative">
          <Progress
            value={member.wellnessScore}
            className="h-2"
            style={{
              backgroundColor: `${themeColors.secondary}20`
            }}
          />
          <div
            className="absolute top-0 left-0 h-2 rounded-full transition-all"
            style={{
              width: `${member.wellnessScore}%`,
              backgroundColor: scoreColor
            }}
          />
        </div>
      </div>

      {member.riskFactors.filter(f => f.impact === 'negative').length > 0 && (
        <div className="mb-4">
          <p
            className="text-xs font-medium mb-2"
            style={{ color: getSubtextColor(themeColors.background) }}
          >
            Risk Factors
          </p>
          <div className="flex flex-wrap gap-1">
            {member.riskFactors
              .filter(f => f.impact === 'negative')
              .slice(0, 3)
              .map(factor => (
                <span
                  key={factor.id}
                  className="text-xs px-2 py-1 rounded-full"
                  style={{
                    backgroundColor: `${scoreColor}15`,
                    color: scoreColor
                  }}
                >
                  {/* show 'h' suffix only for hour-based metrics */}
                  {factor.name}: {factor.value}{factor.unit.includes('hours') ? 'h' : ''}
                </span>
              ))}
          </div>
        </div>
      )}

      {member.alerts.length > 0 && (
        <div
          className="pt-3 border-t"
          style={{ borderColor: `${themeColors.secondary}20` }}
        >
          <div className="flex items-center gap-2">
            {member.alerts.slice(0, 2).map(alert => {
              const Icon = alertTypeIcons[alert.type] || AlertCircle
              return (
                <div
                  key={alert.id}
                  className="flex items-center gap-1 text-xs px-2 py-1 rounded-md"
                  style={{
                    backgroundColor: alert.severity === 'critical' ? '#ef444420' : '#f9731620',
                    color: alert.severity === 'critical' ? '#ef4444' : '#f97316'
                  }}
                >
                  <Icon className="h-3 w-3" />
                  <span className="truncate max-w-[120px]">{alert.type.replace('_', ' ')}</span>
                </div>
              )
            })}
            {member.alerts.length > 2 && (
              <span
                className="text-xs"
                style={{ color: getSubtextColor(themeColors.background) }}
              >
                +{member.alerts.length - 2} more
              </span>
            )}
          </div>
        </div>
      )}

      {member.riskLevel === 'low' && member.alerts.length === 0 && (
        <div
          className="pt-3 border-t text-center"
          style={{ borderColor: `${themeColors.secondary}20` }}
        >
          <span className="text-xs text-green-500">
            Healthy work patterns detected
          </span>
        </div>
      )}
    </div>
  )
}
