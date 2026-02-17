import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Target } from 'lucide-react'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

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
  const completionRate = totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0

  // pick the right insight message based on project state
  const getInsightMessage = () => {
    if (totalProjects === 0) return t.advancedAnalytics.projectOverview.noProjects
    if (completionRate >= 80) return t.advancedAnalytics.projectOverview.highCompletion
    if (completionRate >= 50) return t.advancedAnalytics.projectOverview.halfDone
    if (inProgressProjects > completedProjects) return t.advancedAnalytics.projectOverview.manyActive
    return t.advancedAnalytics.projectOverview.gettingStarted
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          {t.advancedAnalytics.projectOverview.title}
        </CardTitle>
        <CardDescription>
          {t.advancedAnalytics.projectOverview.subtitle}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg bg-green-50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">
                {t.advancedAnalytics.projectOverview.completedProjects}
              </span>
            </div>
            <span className="text-base sm:text-lg font-bold text-green-600">{completedProjects}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg bg-blue-50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">
                {t.advancedAnalytics.projectOverview.activeProjects}
              </span>
            </div>
            <span className="text-base sm:text-lg font-bold text-blue-600">{inProgressProjects}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg bg-gray-50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">
                {t.advancedAnalytics.projectOverview.totalProjects}
              </span>
            </div>
            <span className="text-base sm:text-lg font-bold text-gray-600">{totalProjects}</span>
          </div>
        </div>

        {totalProjects > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                {t.advancedAnalytics.projectOverview.completionRate}
              </span>
              <span className="text-sm font-bold text-gray-900">{completionRate.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 bg-green-500 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              {completedProjects} {t.advancedAnalytics.projectOverview.projectsFinished.replace('{total}', String(totalProjects))}
            </p>
          </div>
        )}

        <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-blue-50 rounded-lg">
          <h5 className="text-sm font-semibold text-blue-800 mb-1">
            {t.advancedAnalytics.projectOverview.quickInsight}
          </h5>
          <p className="text-sm text-blue-700">{getInsightMessage()}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProjectOverview 