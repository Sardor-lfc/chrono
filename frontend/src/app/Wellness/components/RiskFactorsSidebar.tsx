"use client"

import React from 'react'
import { AlertTriangle, TrendingUp, Clock, Calendar, Moon, Coffee } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { TeamWellnessStats } from '../types'

interface RiskFactorsSidebarProps {
  stats: TeamWellnessStats
}

const riskIcons: Record<string, typeof Clock> = {
  'Overtime Hours': Clock,
  'Late Night Work': Moon,
  'Weekend Work': Calendar,
  'No Breaks': Coffee
}

export default function RiskFactorsSidebar({ stats }: RiskFactorsSidebarProps) {
  const { themeColors } = useTheme()

  const insights = [
    {
      title: 'Team Overtime Trend',
      value: '+23%',
      description: 'increase in overtime hours compared to last month',
      trend: 'negative'
    },
    {
      title: 'Vacation Utilization',
      value: '34%',
      description: 'of allocated vacation days used (team average)',
      trend: 'warning'
    },
    {
      title: 'Work-Life Balance',
      value: '2.4',
      description: 'avg weekend work sessions per person this month',
      trend: 'negative'
    }
  ]

  return (
    <div className="space-y-4">
      {/* top risk factors */}
      <Card
        style={{
          backgroundColor: themeColors.background,
          borderColor: `${themeColors.secondary}30`
        }}
      >
        <CardHeader className="pb-3">
          <CardTitle
            className="text-base flex items-center gap-2"
            style={{ color: getTextColor(themeColors.background) }}
          >
            <AlertTriangle className="h-4 w-4 text-orange-500" />
            Top Risk Factors
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {stats.topRiskFactors.map((factor, i) => {
            const Icon = riskIcons[factor.name] || AlertTriangle
            const maxCount = Math.max(...stats.topRiskFactors.map(f => f.count))
            const percentage = (factor.count / maxCount) * 100

            return (
              <div key={factor.name}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4"
                      style={{ color: i === 0 ? '#ef4444' : i === 1 ? '#f97316' : '#eab308' }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: getTextColor(themeColors.background) }}
                    >
                      {factor.name}
                    </span>
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: getSubtextColor(themeColors.background) }}
                  >
                    {factor.count} members
                  </span>
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: `${themeColors.secondary}20` }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: i === 0 ? '#ef4444' : i === 1 ? '#f97316' : '#eab308'
                    }}
                  />
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* quick insights */}
      <Card
        style={{
          backgroundColor: themeColors.background,
          borderColor: `${themeColors.secondary}30`
        }}
      >
        <CardHeader className="pb-3">
          <CardTitle
            className="text-base flex items-center gap-2"
            style={{ color: getTextColor(themeColors.background) }}
          >
            <TrendingUp className="h-4 w-4" style={{ color: themeColors.primary }} />
            Quick Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {insights.map((insight, i) => (
            <div
              key={i}
              className="p-3 rounded-lg"
              style={{
                backgroundColor: insight.trend === 'negative'
                  ? '#ef444410'
                  : insight.trend === 'warning'
                    ? '#eab30810'
                    : '#22c55e10'
              }}
            >
              <div className="flex items-baseline justify-between mb-1">
                <span
                  className="text-xs font-medium"
                  style={{ color: getSubtextColor(themeColors.background) }}
                >
                  {insight.title}
                </span>
                <span
                  className="text-lg font-bold"
                  style={{
                    color: insight.trend === 'negative'
                      ? '#ef4444'
                      : insight.trend === 'warning'
                        ? '#eab308'
                        : '#22c55e'
                  }}
                >
                  {insight.value}
                </span>
              </div>
              <p
                className="text-xs"
                style={{ color: getSubtextColor(themeColors.background) }}
              >
                {insight.description}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* prediction box */}
      <Card
        style={{
          backgroundColor: '#7c3aed10',
          borderColor: '#7c3aed30'
        }}
      >
        <CardContent className="pt-5">
          <div className="flex items-start gap-3">
            <div
              className="p-2 rounded-lg"
              style={{ backgroundColor: '#7c3aed20' }}
            >
              <svg
                className="h-5 w-5"
                style={{ color: '#7c3aed' }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <div>
              <h4
                className="font-semibold text-sm mb-1"
                style={{ color: '#7c3aed' }}
              >
                AI Prediction
              </h4>
              <p
                className="text-xs"
                style={{ color: getSubtextColor(themeColors.background) }}
              >
                Based on current trends, <strong>2 team members</strong> are predicted to reach critical burnout levels within the next 2-3 weeks if no intervention is taken.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
