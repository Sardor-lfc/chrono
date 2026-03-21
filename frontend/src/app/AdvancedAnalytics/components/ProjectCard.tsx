import React from 'react'
import { Badge } from '@/components/ui/badge'
import { formatters } from '@/app/Projects/utils/projectUtils'
import { ProjectProfitability } from '../types'
import { getMarginBadgeColor, getProgressBarColor, getBudgetStatusText } from '../utils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useTheme } from '@/contexts/ThemeContext'

interface ProjectCardProps {
  project: ProjectProfitability
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { t } = useTranslation()
  const { themeColors } = useTheme()

  const statusBadgeColor = project.status === 'completed'
    ? 'bg-green-100 text-green-800 border-green-200'
    : 'bg-blue-100 text-blue-800 border-blue-200'

  const statusLabel = project.status === 'completed'
    ? t.advancedAnalytics.projectCard.finished
    : t.advancedAnalytics.projectCard.active
  const profitColor = project.profit >= 0 ? '#10b981' : '#ef4444'

  return (
    <div
      className="p-3 sm:p-4 rounded-lg hover:shadow-md transition-shadow"
      style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div className="flex flex-col">
            <span className="font-medium text-sm sm:text-base" style={{ color: themeColors.primary }}>
              {project.name}
            </span>
            <span className="text-xs sm:text-sm" style={{ color: themeColors.secondary }}>
              {t.advancedAnalytics.projectCard.client} {project.client}
            </span>
          </div>
          <Badge variant="outline" className={statusBadgeColor}>
            {statusLabel}
          </Badge>
        </div>
        <Badge variant="outline" className={`${getMarginBadgeColor(project.margin)} border shrink-0`}>
          {project.margin.toFixed(1)}% {t.advancedAnalytics.projectCard.profit}
        </Badge>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-3">
        <div className="text-xs sm:text-sm">
          <span className="block sm:inline" style={{ color: themeColors.secondary }}>
            {t.advancedAnalytics.projectCard.plannedIncome}
          </span>
          <span className="font-medium sm:ml-1" style={{ color: '#10b981' }}>
            {formatters.currency(project.revenue)}
          </span>
        </div>
        <div className="text-xs sm:text-sm">
          <span className="block sm:inline" style={{ color: themeColors.secondary }}>
            {t.advancedAnalytics.projectCard.actualCost}
          </span>
          <span className="font-medium sm:ml-1" style={{ color: '#3b82f6' }}>
            {formatters.currency(project.cost)}
          </span>
        </div>
        <div className="text-xs sm:text-sm">
          <span className="block sm:inline" style={{ color: themeColors.secondary }}>
            {t.advancedAnalytics.projectCard.profitLoss}
          </span>
          <span className="font-medium sm:ml-1" style={{ color: profitColor }}>
            {formatters.currency(project.profit)}
          </span>
        </div>
        <div className="text-xs sm:text-sm">
          <span className="block sm:inline" style={{ color: themeColors.secondary }}>
            {t.advancedAnalytics.projectCard.timeUsed}
          </span>
          <span className="font-medium sm:ml-1" style={{ color: themeColors.primary }}>
            {project.timeSpent}h {t.advancedAnalytics.projectCard.of} {project.budgetHours}h
          </span>
        </div>
      </div>

      <div className="w-full rounded-full h-1.5 sm:h-2" style={{ backgroundColor: themeColors.border + '60' }}>
        <div
          className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${getProgressBarColor(project.margin)}`}
          style={{ width: `${Math.min(Math.max(project.margin, 0), 100)}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[10px] sm:text-xs mt-2" style={{ color: themeColors.secondary }}>
        <span>{t.advancedAnalytics.projectCard.hourlyRate} {formatters.currency(project.hourlyRate)}</span>
        <span>{getBudgetStatusText(project.timeSpent, project.budgetHours, t)}</span>
      </div>
    </div>
  )
}

export default ProjectCard
