import React from 'react'
import { Sun, Zap, TrendingUp, Coffee, LucideIcon } from 'lucide-react'
import { ThemeColors, ProductivityPattern } from './types'
import SummaryCard from './SummaryCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

// shows when you're most productive during the day
// peak hours, good hours, and low-energy times

interface ProductivityPatternsCardProps {
  data: ProductivityPattern
  themeColors: ThemeColors
}

// config for each type of productivity period
interface PatternConfig {
  color: 'green' | 'blue' | 'amber'
  icon: LucideIcon
  badge: string
}

export default function ProductivityPatternsCard({ data, themeColors }: ProductivityPatternsCardProps) {
  const { t } = useTranslation()
  // set up the display config for each pattern type
  const patterns: Array<{ label: string; start: string; end: string; config: PatternConfig }> = [
    {
      ...data.best,
      config: { color: 'green', icon: Zap, badge: t.dashboard.weeklySummary.peak }
    },
    {
      ...data.good,
      config: { color: 'blue', icon: TrendingUp, badge: t.dashboard.weeklySummary.good }
    },
    {
      ...data.low,
      config: { color: 'amber', icon: Coffee, badge: t.dashboard.weeklySummary.low }
    }
  ]

  return (
    <SummaryCard title={t.dashboard.weeklySummary.productivityPatterns} icon={Sun} themeColors={themeColors}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {patterns.map((pattern, index) => (
          <PatternItem
            key={index}
            label={pattern.label}
            start={pattern.start}
            end={pattern.end}
            config={pattern.config}
            themeColors={themeColors}
          />
        ))}
      </div>
    </SummaryCard>
  )
}

// single productivity time slot
function PatternItem({
  label,
  start,
  end,
  config,
  themeColors
}: {
  label: string
  start: string
  end: string
  config: PatternConfig
  themeColors: ThemeColors
}) {
  // get the right tailwind classes for this color
  const colorClasses = getColorClasses(config.color)

  return (
    <div className={`p-3 rounded-lg ${colorClasses.bg}`}>
      {/* icon and badge row */}
      <div className="flex items-center justify-between mb-1">
        <config.icon className={`w-4 h-4 ${colorClasses.text}`} />
        <span className={`text-xs px-2 py-0.5 rounded-full ${colorClasses.bg} ${colorClasses.text} font-medium`}>
          {config.badge}
        </span>
      </div>

      {/* time period label */}
      <p className={`font-medium ${colorClasses.text}`}>
        {label}
      </p>

      {/* actual time range */}
      <p className="text-xs" style={{ color: themeColors.secondary }}>
        {start} - {end}
      </p>
    </div>
  )
}

// helper to get the right tailwind classes for each color
function getColorClasses(color: 'green' | 'blue' | 'amber') {
  const classes = {
    green: { bg: 'bg-green-500/10', text: 'text-green-600' },
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-600' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-600' }
  }
  return classes[color]
}
