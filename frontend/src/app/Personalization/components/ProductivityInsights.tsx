import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  Settings,
  TrendingUp,
  Target,
  Clock,
  CheckCircle,
  Lightbulb,
  AlertCircle,
  Star,
  Info
} from 'lucide-react'
import { ProductivityInsight } from '../types'
import { PERFORMANCE_METRICS, MESSAGES, BUTTON_TEXT } from '../constants'
import { getInsightColorClasses, formatImpactLevel } from '../utils'

interface ProductivityInsightsProps {
  productivityInsights: ProductivityInsight[]
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
  }
}

// Get icon component for different insight types
const getInsightIcon = (type: string) => {
  const colorClasses = getInsightColorClasses(type)
  const className = `h-5 w-5 ${colorClasses.iconColor}`

  switch (type) {
    case 'tip':
      return <Lightbulb className={className} />
    case 'warning':
      return <AlertCircle className={className} />
    case 'achievement':
      return <Star className={className} />
    case 'suggestion':
      return <Info className={className} />
    default:
      return <Info className={className} />
  }
}

// Individual insight card component
const InsightCard: React.FC<{ insight: ProductivityInsight }> = ({ insight }) => {
  const colorClasses = getInsightColorClasses(insight.type)

  return (
    <Card className={`shadow-lg border-2 ${colorClasses.border} ${colorClasses.bg}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            {getInsightIcon(insight.type)}
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{insight.title}</h3>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="capitalize">
                  {formatImpactLevel(insight.impact)}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {insight.category}
                </Badge>
              </div>
            </div>
            <p className="text-gray-700 mb-4">{insight.description}</p>

            <div className="flex gap-2">
              <Button size="sm">{BUTTON_TEXT.APPLY}</Button>
              <Button variant="outline" size="sm">{BUTTON_TEXT.LEARN_MORE}</Button>
              <Button variant="outline" size="sm">{BUTTON_TEXT.DISMISS}</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Performance metrics progress bar
const PerformanceMetric: React.FC<{
  label: string
  value: number
}> = ({ label, value }) => (
  <div>
    <div className="flex justify-between text-sm mb-1">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <Progress value={value} className="h-2" />
  </div>
)

// Performance trends card
const PerformanceTrendsCard: React.FC<{ backgroundColor: string; primaryColor: string }> = ({ backgroundColor, primaryColor }) => (
  <Card className="shadow-lg border-0" style={{ backgroundColor }}>
    <CardHeader>
      <CardTitle className="flex items-center gap-2" style={{ color: primaryColor }}>
        <TrendingUp className="h-5 w-5 text-green-500" />
        Performance Trends
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        <PerformanceMetric
          label="Focus Score"
          value={PERFORMANCE_METRICS.FOCUS_SCORE}
        />
        <PerformanceMetric
          label="Time Management"
          value={PERFORMANCE_METRICS.TIME_MANAGEMENT}
        />
        <PerformanceMetric
          label="Work-Life Balance"
          value={PERFORMANCE_METRICS.WORK_LIFE_BALANCE}
        />
      </div>
    </CardContent>
  </Card>
)

// Weekly goals item
const WeeklyGoalItem: React.FC<{
  icon: React.ReactNode
  label: string
  badgeText: string
  badgeVariant: 'completed' | 'in-progress' | 'pending'
}> = ({ icon, label, badgeText, badgeVariant }) => {
  const badgeClasses = {
    completed: 'bg-green-100 text-green-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    pending: '',
  }

  return (
    <div className="flex items-center gap-3">
      {icon}
      <span className="flex-1">{label}</span>
      <Badge
        className={badgeClasses[badgeVariant]}
        variant={badgeVariant === 'pending' ? 'outline' : undefined}
      >
        {badgeText}
      </Badge>
    </div>
  )
}

// Weekly goals card
const WeeklyGoalsCard: React.FC<{ backgroundColor: string; primaryColor: string }> = ({ backgroundColor, primaryColor }) => (
  <Card className="shadow-lg border-0" style={{ backgroundColor }}>
    <CardHeader>
      <CardTitle className="flex items-center gap-2" style={{ color: primaryColor }}>
        <Target className="h-5 w-5 text-blue-500" />
        Weekly Goals
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        <WeeklyGoalItem
          icon={<CheckCircle className="h-5 w-5 text-green-500" />}
          label="Complete 40 hours of focused work"
          badgeText="Done"
          badgeVariant="completed"
        />
        <WeeklyGoalItem
          icon={<Clock className="h-5 w-5 text-blue-500" />}
          label="Take breaks every 90 minutes"
          badgeText="In Progress"
          badgeVariant="in-progress"
        />
        <WeeklyGoalItem
          icon={<Target className="h-5 w-5 text-gray-400" />}
          label="Limit meetings to 4 hours/day"
          badgeText="Pending"
          badgeVariant="pending"
        />
      </div>
    </CardContent>
  </Card>
)

const ProductivityInsights: React.FC<ProductivityInsightsProps> = ({ productivityInsights, themeColors }) => {
  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>{MESSAGES.INSIGHTS_HEADER}</h2>
        <Button variant="outline" className="gap-2" style={{ borderColor: themeColors.primary, color: themeColors.primary }}>
          <Settings className="h-4 w-4" />
          {MESSAGES.INSIGHT_SETTINGS}
        </Button>
      </div>

      {/* Insights list */}
      <div className="space-y-4">
        {productivityInsights.map((insight) => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </div>

      {/* Performance and goals grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceTrendsCard backgroundColor={themeColors.background} primaryColor={themeColors.primary} />
        <WeeklyGoalsCard backgroundColor={themeColors.background} primaryColor={themeColors.primary} />
      </div>
    </div>
  )
}

export default ProductivityInsights
