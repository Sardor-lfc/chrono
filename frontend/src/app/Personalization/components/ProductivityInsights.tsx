import React from 'react'
import { Badge } from '@/components/ui/badge'
import { PieChart, Lightbulb, AlertCircle, Star, Info } from 'lucide-react'
import { ProductivityInsight } from '../types'
import { useTranslation } from '../i18n/TranslationContext'
import { useProductivityInsights } from '../hooks/useProductivityInsights'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface ProductivityInsightsProps {
  themeColors: ThemeColors
}

const insightConfig: Record<string, { icon: typeof Lightbulb; color: string; bg: string }> = {
  tip: { icon: Lightbulb, color: '#3b82f6', bg: '#eff6ff' },
  warning: { icon: AlertCircle, color: '#f59e0b', bg: '#fffbeb' },
  achievement: { icon: Star, color: '#10b981', bg: '#ecfdf5' },
  suggestion: { icon: Info, color: '#8b5cf6', bg: '#f5f3ff' },
}

const InsightCard: React.FC<{
  insight: ProductivityInsight
  impactLabels: Record<string, string>
}> = ({ insight, impactLabels }) => {
  const config = insightConfig[insight.type] || insightConfig.tip
  const Icon = config.icon

  return (
    <div
      className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border-l-[3px]"
      style={{ borderLeftColor: config.color, backgroundColor: config.bg }}
    >
      <div className="flex-shrink-0 mt-0.5">
        <Icon className="h-5 w-5" style={{ color: config.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="text-sm font-medium text-gray-900">{insight.title}</h3>
          <Badge
            variant="outline"
            className="text-[10px] px-1.5 py-0 capitalize"
            style={{ borderColor: `${config.color}40`, color: config.color }}
          >
            {impactLabels[insight.impact] || insight.impact}
          </Badge>
        </div>
        <p className="text-sm text-gray-600">{insight.description}</p>
      </div>
    </div>
  )
}

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <div className="text-xs text-gray-500">{label}</div>
    <div className="text-xl font-semibold text-gray-900 mt-0.5">{value}</div>
  </div>
)

const ProductivityInsights: React.FC<ProductivityInsightsProps> = ({ themeColors }) => {
  const { t } = useTranslation()
  const { stats, insights, categories, isLoading, error } = useProductivityInsights()

  const impactLabels: Record<string, string> = {
    low: t.impact.low,
    medium: t.impact.medium,
    high: t.impact.high,
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h2 className="text-lg sm:text-xl font-semibold" style={{ color: themeColors.primary }}>
          {t.headers.productivityInsights}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {stats
            ? `Read from the last ${stats.weeksAnalyzed} weeks of your tracked time`
            : 'Read from your tracked time'}
        </p>
      </div>

      {isLoading && <p className="text-sm text-gray-500">Reading your entries...</p>}

      {error && (
        <p className="text-sm text-gray-500">
          Could not load your tracking history right now.
        </p>
      )}

      {!isLoading && !error && (
        <>
          <div className="space-y-3">
            {insights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} impactLabels={impactLabels} />
            ))}
          </div>

          {stats && stats.totalEntries > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div
                className="rounded-xl border p-4 sm:p-5"
                style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
              >
                <h3 className="text-sm font-semibold mb-4" style={{ color: themeColors.primary }}>
                  Tracking Summary
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <Stat label="Hours tracked" value={`${Math.round(stats.totalHoursTracked)}h`} />
                  <Stat label="Average per day" value={`${stats.avgHoursPerDay}h`} />
                  <Stat label="Entries logged" value={String(stats.totalEntries)} />
                  <Stat label="Categories used" value={String(stats.uniqueCategories)} />
                </div>
              </div>

              <div
                className="rounded-xl border p-4 sm:p-5"
                style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <PieChart className="h-4 w-4 text-blue-500" />
                  <h3 className="text-sm font-semibold" style={{ color: themeColors.primary }}>
                    Where Your Time Goes
                  </h3>
                </div>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm text-gray-600 truncate">{category.name}</span>
                        <span className="text-sm font-medium text-gray-900">{category.percent}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${category.percent}%`, backgroundColor: themeColors.accent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ProductivityInsights
