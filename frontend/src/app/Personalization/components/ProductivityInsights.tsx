import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  TrendingUp,
  Target,
  Clock,
  CheckCircle,
  Lightbulb,
  AlertCircle,
  Star,
  Info,
} from 'lucide-react'
import { ProductivityInsight } from '../types'
import { PERFORMANCE_METRICS } from '../constants'
import { useTranslation } from '../i18n/TranslationContext'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface ProductivityInsightsProps {
  productivityInsights: ProductivityInsight[]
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
  buttonLabels: { apply: string; dismiss: string }
}> = ({ insight, impactLabels, buttonLabels }) => {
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
        <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
        <div className="flex gap-2">
          <Button size="sm" className="h-7 text-xs px-3" style={{ backgroundColor: config.color }}>
            {buttonLabels.apply}
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-xs px-3 text-gray-500">
            {buttonLabels.dismiss}
          </Button>
        </div>
      </div>
    </div>
  )
}

const Metric: React.FC<{
  label: string
  value: number
  color: string
}> = ({ label, value, color }) => (
  <div>
    <div className="flex justify-between items-center mb-1.5">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="text-sm font-medium" style={{ color }}>{value}%</span>
    </div>
    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${value}%`, backgroundColor: color }}
      />
    </div>
  </div>
)

const GoalRow: React.FC<{
  icon: React.ReactNode
  label: string
  status: string
  variant: 'done' | 'active' | 'pending'
}> = ({ icon, label, status, variant }) => {
  const styles = {
    done: { bg: '#ecfdf5', color: '#059669' },
    active: { bg: '#eff6ff', color: '#2563eb' },
    pending: { bg: '#f3f4f6', color: '#6b7280' },
  }
  const s = styles[variant]

  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className="flex-shrink-0">{icon}</span>
      <span className="flex-1 text-sm text-gray-700">{label}</span>
      <span
        className="text-xs font-medium px-2 py-0.5 rounded-full"
        style={{ backgroundColor: s.bg, color: s.color }}
      >
        {status}
      </span>
    </div>
  )
}

const ProductivityInsights: React.FC<ProductivityInsightsProps> = ({ productivityInsights, themeColors }) => {
  const { t } = useTranslation()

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
        <p className="text-sm text-gray-500 mt-1">Tips and insights to help you work smarter</p>
      </div>

      <div className="space-y-3">
        {productivityInsights.map((insight) => (
          <InsightCard
            key={insight.id}
            insight={insight}
            impactLabels={impactLabels}
            buttonLabels={{ apply: t.buttons.apply, dismiss: t.buttons.dismiss }}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="rounded-xl border p-4 sm:p-5"
          style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
        >
          <div className="flex items-center gap-2 mb-4 sm:mb-5">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            <h3 className="text-sm font-semibold" style={{ color: themeColors.primary }}>
              {t.headers.performanceTrends}
            </h3>
          </div>
          <div className="space-y-4">
            <Metric label={t.labels.focusScore} value={PERFORMANCE_METRICS.FOCUS_SCORE} color="#3b82f6" />
            <Metric label={t.labels.timeManagement} value={PERFORMANCE_METRICS.TIME_MANAGEMENT} color="#10b981" />
            <Metric label={t.labels.workLifeBalance} value={PERFORMANCE_METRICS.WORK_LIFE_BALANCE} color="#f59e0b" />
          </div>
        </div>

        <div
          className="rounded-xl border p-4 sm:p-5"
          style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Target className="h-4 w-4 text-blue-500" />
            <h3 className="text-sm font-semibold" style={{ color: themeColors.primary }}>
              {t.headers.weeklyGoals}
            </h3>
          </div>
          <div className="divide-y" style={{ borderColor: themeColors.border }}>
            <GoalRow
              icon={<CheckCircle className="h-4 w-4 text-emerald-500" />}
              label={t.weeklyGoals.completeFocusedWork}
              status={t.labels.done}
              variant="done"
            />
            <GoalRow
              icon={<Clock className="h-4 w-4 text-blue-500" />}
              label={t.weeklyGoals.takeBreaks}
              status={t.labels.inProgress}
              variant="active"
            />
            <GoalRow
              icon={<Target className="h-4 w-4 text-gray-400" />}
              label={t.weeklyGoals.limitMeetings}
              status={t.labels.pending}
              variant="pending"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductivityInsights
