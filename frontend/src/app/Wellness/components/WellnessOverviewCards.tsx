"use client"

import React from 'react'
import { Heart, AlertTriangle, AlertCircle, TrendingDown, TrendingUp, Users } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { TeamWellnessStats } from '../types'
import { COLORS } from '../constants'

interface WellnessOverviewCardsProps {
  stats: TeamWellnessStats
}

export default function WellnessOverviewCards({ stats }: WellnessOverviewCardsProps) {
  const { themeColors } = useTheme()

  const cards = [
    {
      title: 'Team Wellness Score',
      value: stats.averageScore,
      suffix: '/100',
      change: stats.scoreChange,
      icon: Heart,
      color: stats.averageScore >= 70 ? COLORS.green : stats.averageScore >= 50 ? COLORS.yellow : COLORS.red,
    },
    {
      title: 'Healthy Members',
      value: stats.healthyCount,
      suffix: `/${stats.totalMembers}`,
      subtext: 'Score 80 or above',
      icon: Users,
      color: COLORS.green,
    },
    {
      title: 'At Risk',
      value: stats.atRiskCount,
      suffix: stats.atRiskCount === 1 ? ' member' : ' members',
      subtext: 'Score below 60',
      icon: AlertTriangle,
      color: COLORS.orange,
    },
    {
      title: 'Critical',
      value: stats.criticalCount,
      suffix: stats.criticalCount === 1 ? ' member' : ' members',
      subtext: 'Score below 40',
      icon: AlertCircle,
      color: COLORS.red,
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl p-3 sm:p-4 md:p-5 transition-all hover:shadow-md"
          style={{
            backgroundColor: themeColors.background,
            border: `1px solid ${themeColors.secondary}30`
          }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium mb-1" style={{ color: getSubtextColor(themeColors.background) }}>
                {card.title}
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: card.color }}>
                  {card.value}
                </span>
                <span className="text-sm" style={{ color: getSubtextColor(themeColors.background) }}>
                  {card.suffix}
                </span>
              </div>
              {card.change !== undefined && (
                <div className={`flex items-center gap-1 mt-1 text-xs ${card.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {card.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  <span>{Math.abs(card.change)} pts from last week</span>
                </div>
              )}
              {card.subtext && (
                <p className="text-xs mt-1" style={{ color: getSubtextColor(themeColors.background) }}>
                  {card.subtext}
                </p>
              )}
            </div>
            <div className="p-3 rounded-xl" style={{ backgroundColor: `${card.color}15` }}>
              <card.icon className="h-5 w-5" style={{ color: card.color }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
