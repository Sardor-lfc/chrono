import React from 'react'
import { BarChart3 } from 'lucide-react'
import { ThemeColors, DailyHours } from './types'
import SummaryCard from './SummaryCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

// shows a bar chart of hours worked each day
// bars are colored based on whether you hit your target

interface DailyBreakdownCardProps {
  data: DailyHours[]
  themeColors: ThemeColors
}

export default function DailyBreakdownCard({ data, themeColors }: DailyBreakdownCardProps) {
  const { t } = useTranslation()
  // find the highest day so we can scale the bars
  const maxHours = Math.max(...data.map(d => d.hours), 10)

  return (
    <SummaryCard title={t.dashboard.weeklySummary.dailyHours} icon={BarChart3} themeColors={themeColors}>
      {/* the bar chart */}
      <div className="flex items-end justify-between gap-2 h-24">
        {data.map((day, index) => (
          <DayBar
            key={index}
            day={day}
            maxHours={maxHours}
            themeColors={themeColors}
          />
        ))}
      </div>

      {/* legend explaining the colors */}
      <ChartLegend themeColors={themeColors} />
    </SummaryCard>
  )
}

// single day's bar in the chart
function DayBar({
  day,
  maxHours,
  themeColors
}: {
  day: DailyHours
  maxHours: number
  themeColors: ThemeColors
}) {
  const heightPercent = (day.hours / maxHours) * 100
  const metTarget = day.hours >= day.target

  return (
    <div className="flex-1 flex flex-col items-center">
      {/* hours label above bar */}
      <span className="text-xs mb-1" style={{ color: themeColors.primary }}>
        {day.hours}h
      </span>

      {/* the actual bar */}
      <div className="w-full relative h-16">
        <div
          className="absolute bottom-0 w-full rounded-t transition-all"
          style={{
            height: `${heightPercent}%`,
            backgroundColor: metTarget ? themeColors.accent : '#f59e0b'
          }}
        />
      </div>

      {/* day label below bar */}
      <span className="text-xs mt-1" style={{ color: themeColors.secondary }}>
        {day.day}
      </span>
    </div>
  )
}

// explains what the bar colors mean
function ChartLegend({ themeColors }: { themeColors: ThemeColors }) {
  const { t } = useTranslation()
  return (
    <div
      className="flex justify-center gap-4 mt-2 text-xs"
      style={{ color: themeColors.secondary }}
    >
      <div className="flex items-center gap-1">
        <div
          className="w-2 h-2 rounded"
          style={{ backgroundColor: themeColors.accent }}
        />
        <span>{t.dashboard.weeklySummary.metTarget}</span>
      </div>
      <div className="flex items-center gap-1">
        <div className="w-2 h-2 rounded bg-amber-500" />
        <span>{t.dashboard.weeklySummary.belowTarget}</span>
      </div>
    </div>
  )
}
