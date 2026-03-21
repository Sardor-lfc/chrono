import React from 'react'
import { LineChart, AlertTriangle, PieChart } from 'lucide-react'
import { OverallMetrics } from '../types'
import ProjectCard from './ProjectCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useTheme } from '@/contexts/ThemeContext'

interface ProfitabilityAnalysisProps {
  overallMetrics: OverallMetrics
  projectsLoading: boolean
  projectsError: string | null
  totalProjects: number
}

const ProfitabilityAnalysis: React.FC<ProfitabilityAnalysisProps> = ({
  overallMetrics,
  projectsLoading,
  projectsError
}) => {
  const { t } = useTranslation()
  const { themeColors } = useTheme()

  const renderContent = () => {
    if (projectsLoading) {
      return (
        <div className="flex items-center justify-center py-8">
          <div
            className="animate-spin rounded-full h-8 w-8 border-b-2"
            style={{ borderColor: themeColors.primary }}
          />
          <span className="ml-2" style={{ color: themeColors.secondary }}>
            {t.advancedAnalytics.profitability.loading}
          </span>
        </div>
      )
    }

    if (projectsError) {
      return (
        <div className="text-center py-8 text-red-500">
          <AlertTriangle className="h-8 w-8 mx-auto mb-2" />
          <p>{t.advancedAnalytics.profitability.errorPrefix} {projectsError}</p>
        </div>
      )
    }

    if (overallMetrics.projects.length === 0) {
      return (
        <div className="text-center py-8" style={{ color: themeColors.secondary }}>
          <PieChart className="h-12 w-12 mx-auto mb-4 opacity-40" />
          <p>{t.advancedAnalytics.profitability.noData}</p>
          <p className="text-sm opacity-70">{t.advancedAnalytics.profitability.noDataHint}</p>
        </div>
      )
    }

    return (
      <div className="space-y-3">
        {overallMetrics.projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    )
  }

  return (
    <div
      className="rounded-xl p-3 sm:p-6"
      style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
    >
      <div className="space-y-6">
        <div className="space-y-3">
          <h4 className="font-semibold flex items-center gap-2" style={{ color: themeColors.primary }}>
            <LineChart className="h-4 w-4" />
            {t.advancedAnalytics.profitability.title}
          </h4>
          <p className="text-sm mb-4" style={{ color: themeColors.secondary }}>
            {t.advancedAnalytics.profitability.description}
          </p>

          {renderContent()}
        </div>
      </div>
    </div>
  )
}

export default ProfitabilityAnalysis
