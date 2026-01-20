import React from 'react'
import { Star, TrendingUp, Zap, TrendingDown, Target, LucideIcon } from 'lucide-react'
import { ThemeColors, Insight } from './types'
import SummaryCard from './SummaryCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

// shows AI-generated tips and observations about your work patterns

interface AIInsightsCardProps {
  insights: Insight[]
  themeColors: ThemeColors
}

// styling config for each insight type
interface InsightStyle {
  bg: string
  border: string
  icon: LucideIcon
  color: string
}

export default function AIInsightsCard({ insights, themeColors }: AIInsightsCardProps) {
  const { t } = useTranslation()
  return (
    <SummaryCard
      title={t.dashboard.weeklySummary.aiInsights}
      icon={Star}
      themeColors={themeColors}
      badge={t.dashboard.weeklySummary.aiGenerated}
      badgeColor="purple"
    >
      <div className="space-y-2">
        {insights.map((insight, index) => (
          <InsightItem
            key={index}
            insight={insight}
            themeColors={themeColors}
          />
        ))}
      </div>
    </SummaryCard>
  )
}

// single insight card
function InsightItem({ insight, themeColors }: { insight: Insight; themeColors: ThemeColors }) {
  const style = getInsightStyle(insight.type)

  return (
    <div className={`p-3 rounded-lg border ${style.bg} ${style.border}`}>
      <div className="flex items-start gap-2">
        {/* icon */}
        <style.icon className={`w-4 h-4 mt-0.5 ${style.color}`} />

        {/* text content */}
        <div>
          <p className="font-medium text-sm" style={{ color: themeColors.primary }}>
            {insight.title}
          </p>
          <p className="text-xs" style={{ color: themeColors.secondary }}>
            {insight.message}
          </p>
        </div>
      </div>
    </div>
  )
}

// get the right colors and icon for each insight type
function getInsightStyle(type: Insight['type']): InsightStyle {
  const styles: Record<Insight['type'], InsightStyle> = {
    positive: {
      bg: 'bg-green-500/10',
      border: 'border-green-500/30',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    suggestion: {
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/30',
      icon: Zap,
      color: 'text-blue-600'
    },
    warning: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/30',
      icon: TrendingDown,
      color: 'text-amber-600'
    }
  }

  return styles[type] || {
    bg: 'bg-gray-500/10',
    border: 'border-gray-500/30',
    icon: Target,
    color: 'text-gray-600'
  }
}
