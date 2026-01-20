import React from 'react'
import { BarChart3, ArrowUp, ArrowDown } from 'lucide-react'
import { ThemeColors, TeamComparison } from './types'
import SummaryCard from './SummaryCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

// shows how you compare to your team average

interface TeamComparisonCardProps {
  data: TeamComparison
  themeColors: ThemeColors
}

export default function TeamComparisonCard({ data, themeColors }: TeamComparisonCardProps) {
  const { t } = useTranslation()
  return (
    <SummaryCard title={t.dashboard.weeklySummary.teamComparison.title} icon={BarChart3} themeColors={themeColors}>
      <div className="grid grid-cols-2 gap-4">
        <ComparisonStat
          label={t.dashboard.weeklySummary.teamComparison.hours}
          yourValue={data.yourHours}
          teamAverage={data.teamAverage}
          unit="h"
          themeColors={themeColors}
        />
        <ComparisonStat
          label={t.dashboard.weeklySummary.teamComparison.efficiency}
          yourValue={data.yourEfficiency}
          teamAverage={data.teamEfficiency}
          unit="%"
          themeColors={themeColors}
        />
      </div>
    </SummaryCard>
  )
}

// single comparison stat (hours or efficiency)
function ComparisonStat({
  label,
  yourValue,
  teamAverage,
  unit,
  themeColors
}: {
  label: string
  yourValue: number
  teamAverage: number
  unit: string
  themeColors: ThemeColors
}) {
  const isAboveAverage = yourValue > teamAverage
  const difference = Math.abs(yourValue - teamAverage)

  return (
    <div
      className="p-3 rounded-lg"
      style={{ backgroundColor: themeColors.background }}
    >
      {/* label */}
      <p className="text-xs mb-1" style={{ color: themeColors.secondary }}>
        {label}
      </p>

      {/* your value */}
      <p className="text-xl font-bold" style={{ color: themeColors.primary }}>
        {yourValue}{unit}
      </p>

      {/* comparison to team */}
      <ComparisonIndicator
        isAboveAverage={isAboveAverage}
        difference={difference}
        unit={unit}
      />
    </div>
  )
}

// shows if you're above or below team average
function ComparisonIndicator({
  isAboveAverage,
  difference,
  unit
}: {
  isAboveAverage: boolean
  difference: number
  unit: string
}) {
  const { t } = useTranslation()
  // format the difference nicely
  const formattedDiff = unit === 'h' ? difference.toFixed(1) : difference

  if (isAboveAverage) {
    return (
      <div className="flex items-center gap-1 mt-1">
        <ArrowUp className="w-3 h-3 text-green-500" />
        <span className="text-xs text-green-600">
          +{formattedDiff}{unit} {t.dashboard.weeklySummary.teamComparison.aboveAvg}
        </span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1 mt-1">
      <ArrowDown className="w-3 h-3 text-amber-500" />
      <span className="text-xs text-amber-600">
        {formattedDiff}{unit} {t.dashboard.weeklySummary.teamComparison.belowAvg}
      </span>
    </div>
  )
}
