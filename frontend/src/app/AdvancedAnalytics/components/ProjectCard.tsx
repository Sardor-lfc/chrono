import React from 'react'
import { Badge } from '@/components/ui/badge'
import { formatters } from '@/app/Projects/utils/projectUtils'
import { ProjectProfitability } from '../types'
import { getMarginBadgeColor, getProgressBarColor, getBudgetStatusText } from '../utils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ProjectCardProps {
  project: ProjectProfitability
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { t } = useTranslation()

  const statusBadgeColor = project.status === 'completed'
    ? 'bg-green-100 text-green-800 border-green-200'
    : 'bg-blue-100 text-blue-800 border-blue-200'

  const statusLabel = project.status === 'completed'
    ? t.advancedAnalytics.projectCard.finished
    : t.advancedAnalytics.projectCard.active
  const profitColor = project.profit >= 0 ? 'text-green-600' : 'text-red-600'

  return (
    <div className="p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-medium text-gray-900">{project.name}</span>
            <span className="text-sm text-gray-500">
              {t.advancedAnalytics.projectCard.client} {project.client}
            </span>
          </div>
          <Badge variant="outline" className={statusBadgeColor}>
            {statusLabel}
          </Badge>
        </div>
        <Badge variant="outline" className={`${getMarginBadgeColor(project.margin)} border`}>
          {project.margin.toFixed(1)}% {t.advancedAnalytics.projectCard.profit}
        </Badge>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
        <div className="text-sm">
          <span className="text-gray-500">{t.advancedAnalytics.projectCard.plannedIncome}</span>
          <span className="font-medium text-green-600 ml-1">
            {formatters.currency(project.revenue)}
          </span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">{t.advancedAnalytics.projectCard.actualCost}</span>
          <span className="font-medium text-blue-600 ml-1">
            {formatters.currency(project.cost)}
          </span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">{t.advancedAnalytics.projectCard.profitLoss}</span>
          <span className={`font-medium ml-1 ${profitColor}`}>
            {formatters.currency(project.profit)}
          </span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">{t.advancedAnalytics.projectCard.timeUsed}</span>
          <span className="font-medium text-gray-700 ml-1">
            {project.timeSpent}h {t.advancedAnalytics.projectCard.of} {project.budgetHours}h
          </span>
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${getProgressBarColor(project.margin)}`}
          style={{ width: `${Math.min(Math.max(project.margin, 0), 100)}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
        <span>{t.advancedAnalytics.projectCard.hourlyRate} {formatters.currency(project.hourlyRate)}</span>
        <span>{getBudgetStatusText(project.timeSpent, project.budgetHours, t)}</span>
      </div>
    </div>
  )
}

export default ProjectCard
