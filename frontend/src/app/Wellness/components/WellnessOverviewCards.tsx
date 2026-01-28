"use client"

import React from 'react'
import { Heart, AlertTriangle, AlertCircle, TrendingDown, TrendingUp, Users } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { TeamWellnessStats } from '../types'

interface WellnessOverviewCardsProps {
  stats: TeamWellnessStats
}

export default function WellnessOverviewCards({ stats }: WellnessOverviewCardsProps) {
  const { themeColors } = useTheme()

  // green >= 70, yellow 50-69, red < 50
  const cards = [
    {
      title: 'Team Wellness Score',
      value: stats.averageScore,
      suffix: '/100',
      change: stats.scoreChange,
      icon: Heart,
      color: stats.averageScore >= 70 ? '#22c55e' : stats.averageScore >= 50 ? '#eab308' : '#ef4444'
    },
    {
      title: 'Healthy Members',
      value: stats.healthyCount,
      suffix: `/${stats.totalMembers}`,
      subtext: 'Score above 70',
      icon: Users,
      color: '#22c55e'
    },
    {
      title: 'At Risk',
      value: stats.atRiskCount,
      suffix: ' members',
      subtext: 'Score 40-70',
      icon: AlertTriangle,
      color: '#f97316'
    },
    {
      title: 'Critical',
      value: stats.criticalCount,
      suffix: ' member',
      subtext: 'Needs immediate attention',
      icon: AlertCircle,
      color: '#ef4444'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl p-5 transition-all hover:shadow-md"
          style={{
            backgroundColor: themeColors.background,
            border: `1px solid ${themeColors.secondary}30`
          }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p
                className="text-sm font-medium mb-1"
                style={{ color: getSubtextColor(themeColors.background) }}
              >
                {card.title}
              </p>
              <div className="flex items-baseline gap-1">
                <span
                  className="text-3xl font-bold"
                  style={{ color: card.color }}
                >
                  {card.value}
                </span>
                <span
                  className="text-sm"
                  style={{ color: getSubtextColor(themeColors.background) }}
                >
                  {card.suffix}
                </span>
              </div>
              {card.change !== undefined && (
                <div className={`flex items-center gap-1 mt-1 text-xs ${card.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {card.change >= 0 ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  <span>{Math.abs(card.change)} pts from last week</span>
                </div>
              )}
              {card.subtext && (
                <p
                  className="text-xs mt-1"
                  style={{ color: getSubtextColor(themeColors.background) }}
                >
                  {card.subtext}
                </p>
              )}
            </div>
            <div
              className="p-3 rounded-xl"
              style={{ backgroundColor: `${card.color}15` }}
            >
              <card.icon className="h-5 w-5" style={{ color: card.color }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
