import React from 'react'
import { Clock, Target, Zap, Calendar, ArrowUp, ArrowDown, LucideIcon } from 'lucide-react'
import { ThemeColors, WeeklyMetrics } from './types'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

// shows the 4 main stats at the top: hours, focus time, efficiency, meetings

interface QuickStatsRowProps {
  metrics: WeeklyMetrics
  themeColors: ThemeColors
}

// each stat card has this shape
interface StatItem {
  label: string
  value: string
  change?: number
  percentage?: number
  icon: LucideIcon
  unit?: string
}

export default function QuickStatsRow({ metrics, themeColors }: QuickStatsRowProps) {
  const { t } = useTranslation()

  // calculate the differences from last week
  const hoursDiff = metrics.totalHours - metrics.previousWeekHours
  const efficiencyDiff = metrics.efficiency - metrics.previousEfficiency

  // build the stats array with all the data we need
  const stats: StatItem[] = [
    {
      label: t.dashboard.weeklySummary.stats.totalHours,
      value: `${metrics.totalHours}h`,
      change: hoursDiff,
      icon: Clock,
      unit: 'h'
    },
    {
      label: t.dashboard.weeklySummary.stats.focusTime,
      value: `${metrics.focusTime}h`,
      percentage: Math.round((metrics.focusTime / metrics.totalHours) * 100),
      icon: Target
    },
    {
      label: t.dashboard.weeklySummary.stats.efficiency,
      value: `${metrics.efficiency}%`,
      change: efficiencyDiff,
      icon: Zap,
      unit: '%'
    },
    {
      label: t.dashboard.weeklySummary.stats.meetings,
      value: `${metrics.meetingTime}h`,
      percentage: Math.round((metrics.meetingTime / metrics.totalHours) * 100),
      icon: Calendar
    }
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          stat={stat}
          themeColors={themeColors}
        />
      ))}
    </div>
  )
}

// individual stat card - kept private to this file
function StatCard({ stat, themeColors }: { stat: StatItem; themeColors: ThemeColors }) {
  const { t } = useTranslation()
  const hasChange = stat.change !== undefined
  const hasPercentage = stat.percentage !== undefined
  const isPositive = stat.change !== undefined && stat.change >= 0

  return (
    <div
      className="p-3 rounded-lg"
      style={{ backgroundColor: `${themeColors.accent}15` }}
    >
      {/* icon and label */}
      <div className="flex items-center gap-2 mb-2">
        <stat.icon className="w-4 h-4" style={{ color: themeColors.accent }} />
        <span className="text-xs" style={{ color: themeColors.secondary }}>
          {stat.label}
        </span>
      </div>

      {/* main value */}
      <p className="text-xl font-bold" style={{ color: themeColors.primary }}>
        {stat.value}
      </p>

      {/* show change from last week if we have it */}
      {hasChange && (
        <ChangeIndicator
          value={stat.change!}
          isPositive={isPositive}
          unit={stat.unit || 'h'}
        />
      )}

      {/* show percentage of total if we have it */}
      {hasPercentage && (
        <p className="text-xs mt-1" style={{ color: themeColors.secondary }}>
          {stat.percentage}% {t.dashboard.weeklySummary.ofTotal}
        </p>
      )}
    </div>
  )
}

// little arrow indicator showing up/down trend
function ChangeIndicator({
  value,
  isPositive,
  unit
}: {
  value: number
  isPositive: boolean
  unit: string
}) {
  const { t } = useTranslation()
  const colorClass = isPositive ? 'text-green-500' : 'text-red-500'
  const Arrow = isPositive ? ArrowUp : ArrowDown
  const prefix = isPositive ? '+' : ''

  return (
    <div className="flex items-center gap-1 mt-1">
      <Arrow className={`w-3 h-3 ${colorClass}`} />
      <span className={`text-xs ${colorClass}`}>
        {prefix}{value}{unit} {t.dashboard.weeklySummary.vsLastWeek}
      </span>
    </div>
  )
}
