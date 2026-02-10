import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { formatters } from '@/app/Projects/utils/projectUtils'
import { TrendingUp, DollarSign, Clock, Target, Users } from 'lucide-react'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface MetricsOverviewProps {
  totalProjects: number
  inProgressProjects: number
  totalHoursWorked: number
  avgHourlyRate: number
  totalProfit: number
  overallMargin: number
}

const MetricsOverview: React.FC<MetricsOverviewProps> = ({
  totalProjects,
  inProgressProjects,
  totalHoursWorked,
  avgHourlyRate,
  totalProfit,
  overallMargin
}) => {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8">
      <Card className="border-l-4 border-l-blue-500 shadow-lg">
        <CardContent className="p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">
                {t.advancedAnalytics.metrics.totalProjects}
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600">{totalProjects}</p>
              <div className="flex items-center gap-1 mt-1">
                <Users className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 shrink-0" />
                <span className="text-xs sm:text-sm text-blue-600 truncate">
                  {inProgressProjects} {t.advancedAnalytics.metrics.currentlyActive}
                </span>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-blue-100 rounded-full shrink-0 hidden sm:block">
              <Target className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-green-500 shadow-lg">
        <CardContent className="p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">
                {t.advancedAnalytics.metrics.totalHoursWorked}
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600">{totalHoursWorked.toFixed(1)}h</p>
              <div className="flex items-center gap-1 mt-1">
                <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 shrink-0" />
                <span className="text-xs sm:text-sm text-green-600 truncate">
                  {t.advancedAnalytics.metrics.acrossAllProjects}
                </span>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-green-100 rounded-full shrink-0 hidden sm:block">
              <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-orange-500 shadow-lg">
        <CardContent className="p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">
                {t.advancedAnalytics.metrics.avgHourlyRate}
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-600">
                {formatters.currency(avgHourlyRate)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-orange-500 shrink-0" />
                <span className="text-xs sm:text-sm text-orange-600 truncate">
                  {t.advancedAnalytics.metrics.perHour}
                </span>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-orange-100 rounded-full shrink-0 hidden sm:block">
              <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-purple-500 shadow-lg">
        <CardContent className="p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">
                {t.advancedAnalytics.metrics.totalProfit}
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-purple-600">
                {formatters.currency(totalProfit)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 shrink-0" />
                <span className="text-xs sm:text-sm text-green-600 truncate">
                  {overallMargin.toFixed(1)}% {t.advancedAnalytics.metrics.profitMargin}
                </span>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-purple-100 rounded-full shrink-0 hidden sm:block">
              <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default MetricsOverview 