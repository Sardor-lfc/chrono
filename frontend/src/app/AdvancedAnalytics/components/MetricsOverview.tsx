import React from 'react'
import { formatters } from '@/app/Projects/utils/projectUtils'
import { TrendingUp, DollarSign, Clock, Target, Users } from 'lucide-react'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useTheme } from '@/contexts/ThemeContext'

interface MetricsOverviewProps {
  totalProjects: number
  inProgressProjects: number
  totalHoursWorked: number
  avgHourlyRate: number
  totalProfit: number
  overallMargin: number
}

const METRIC_ACCENTS = [
  { color: '#3b82f6', bg: '#3b82f620' },
  { color: '#10b981', bg: '#10b98120' },
  { color: '#f97316', bg: '#f9731620' },
  { color: '#8b5cf6', bg: '#8b5cf620' },
]

const MetricsOverview: React.FC<MetricsOverviewProps> = ({
  totalProjects,
  inProgressProjects,
  totalHoursWorked,
  avgHourlyRate,
  totalProfit,
  overallMargin
}) => {
  const { t } = useTranslation()
  const { themeColors } = useTheme()

  const metrics = [
    {
      label: t.advancedAnalytics.metrics.totalProjects,
      value: totalProjects,
      sub: `${inProgressProjects} ${t.advancedAnalytics.metrics.currentlyActive}`,
      SubIcon: Users,
      MainIcon: Target,
      accent: METRIC_ACCENTS[0],
    },
    {
      label: t.advancedAnalytics.metrics.totalHoursWorked,
      value: `${totalHoursWorked.toFixed(1)}h`,
      sub: t.advancedAnalytics.metrics.acrossAllProjects,
      SubIcon: Clock,
      MainIcon: Clock,
      accent: METRIC_ACCENTS[1],
    },
    {
      label: t.advancedAnalytics.metrics.avgHourlyRate,
      value: formatters.currency(avgHourlyRate),
      sub: t.advancedAnalytics.metrics.perHour,
      SubIcon: DollarSign,
      MainIcon: DollarSign,
      accent: METRIC_ACCENTS[2],
    },
    {
      label: t.advancedAnalytics.metrics.totalProfit,
      value: formatters.currency(totalProfit),
      sub: `${overallMargin.toFixed(1)}% ${t.advancedAnalytics.metrics.profitMargin}`,
      SubIcon: TrendingUp,
      MainIcon: DollarSign,
      accent: METRIC_ACCENTS[3],
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8">
      {metrics.map((m, i) => (
        <div
          key={i}
          className="rounded-xl p-3 sm:p-4 md:p-6"
          style={{
            backgroundColor: themeColors.cardBg,
            border: `1px solid ${themeColors.border}`,
            borderLeft: `4px solid ${m.accent.color}`
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium truncate" style={{ color: themeColors.secondary }}>
                {m.label}
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: m.accent.color }}>
                {m.value}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <m.SubIcon className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" style={{ color: m.accent.color }} />
                <span className="text-xs sm:text-sm truncate" style={{ color: m.accent.color }}>
                  {m.sub}
                </span>
              </div>
            </div>
            <div
              className="p-2 sm:p-3 rounded-full shrink-0 hidden sm:block"
              style={{ backgroundColor: m.accent.bg }}
            >
              <m.MainIcon className="h-6 w-6 sm:h-8 sm:w-8" style={{ color: m.accent.color }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MetricsOverview
