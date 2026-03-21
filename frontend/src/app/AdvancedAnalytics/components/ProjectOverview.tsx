import React from 'react'
import { Target } from 'lucide-react'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useTheme } from '@/contexts/ThemeContext'

interface ProjectOverviewProps {
  completedProjects: number
  inProgressProjects: number
  totalProjects: number
}

const ProjectOverview: React.FC<ProjectOverviewProps> = ({
  completedProjects,
  inProgressProjects,
  totalProjects
}) => {
  const { t } = useTranslation()
  const { themeColors } = useTheme()
  const completionRate = totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0

  const getInsightMessage = () => {
    if (totalProjects === 0) return t.advancedAnalytics.projectOverview.noProjects
    if (completionRate >= 80) return t.advancedAnalytics.projectOverview.highCompletion
    if (completionRate >= 50) return t.advancedAnalytics.projectOverview.halfDone
    if (inProgressProjects > completedProjects) return t.advancedAnalytics.projectOverview.manyActive
    return t.advancedAnalytics.projectOverview.gettingStarted
  }

  const rows = [
    { label: t.advancedAnalytics.projectOverview.completedProjects, value: completedProjects, color: '#10b981' },
    { label: t.advancedAnalytics.projectOverview.activeProjects, value: inProgressProjects, color: '#3b82f6' },
    { label: t.advancedAnalytics.projectOverview.totalProjects, value: totalProjects, color: themeColors.secondary },
  ]

  return (
    <div
      className="rounded-xl"
      style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
    >
      <div className="p-4 sm:p-5 border-b" style={{ borderColor: themeColors.border }}>
        <h3 className="flex items-center gap-2 font-semibold" style={{ color: themeColors.primary }}>
          <Target className="h-5 w-5" />
          {t.advancedAnalytics.projectOverview.title}
        </h3>
        <p className="text-sm mt-1" style={{ color: themeColors.secondary }}>
          {t.advancedAnalytics.projectOverview.subtitle}
        </p>
      </div>

      <div className="p-4 sm:p-5 space-y-3 sm:space-y-4">
        <div className="space-y-3">
          {rows.map((row, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg"
              style={{ backgroundColor: row.color + '10' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: row.color }} />
                <span className="text-sm font-medium" style={{ color: themeColors.primary }}>
                  {row.label}
                </span>
              </div>
              <span className="text-base sm:text-lg font-bold" style={{ color: row.color }}>
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {totalProjects > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: themeColors.secondary }}>
                {t.advancedAnalytics.projectOverview.completionRate}
              </span>
              <span className="text-sm font-bold" style={{ color: themeColors.primary }}>
                {completionRate.toFixed(1)}%
              </span>
            </div>
            <div className="w-full rounded-full h-2" style={{ backgroundColor: themeColors.border + '60' }}>
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%`, backgroundColor: '#10b981' }}
              />
            </div>
            <p className="text-xs mt-1" style={{ color: themeColors.secondary }}>
              {completedProjects} {t.advancedAnalytics.projectOverview.projectsFinished.replace('{total}', String(totalProjects))}
            </p>
          </div>
        )}

        <div
          className="mt-3 sm:mt-4 p-2.5 sm:p-3 rounded-lg"
          style={{ backgroundColor: themeColors.primary + '10' }}
        >
          <h5 className="text-sm font-semibold mb-1" style={{ color: themeColors.primary }}>
            {t.advancedAnalytics.projectOverview.quickInsight}
          </h5>
          <p className="text-sm" style={{ color: themeColors.secondary }}>
            {getInsightMessage()}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProjectOverview
