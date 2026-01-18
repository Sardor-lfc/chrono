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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="border-l-4 border-l-blue-500 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {t.advancedAnalytics.metrics.totalProjects}
              </p>
              <p className="text-3xl font-bold text-blue-600">{totalProjects}</p>
              <div className="flex items-center gap-1 mt-1">
                <Users className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-blue-600">
                  {inProgressProjects} {t.advancedAnalytics.metrics.currentlyActive}
                </span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Target className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-green-500 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {t.advancedAnalytics.metrics.totalHoursWorked}
              </p>
              <p className="text-3xl font-bold text-green-600">{totalHoursWorked.toFixed(1)}h</p>
              <div className="flex items-center gap-1 mt-1">
                <Clock className="h-4 w-4 text-green-500" />
                <span className="text-sm text-green-600">
                  {t.advancedAnalytics.metrics.acrossAllProjects}
                </span>
              </div>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-orange-500 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {t.advancedAnalytics.metrics.avgHourlyRate}
              </p>
              <p className="text-3xl font-bold text-orange-600">
                {formatters.currency(avgHourlyRate)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <DollarSign className="h-4 w-4 text-orange-500" />
                <span className="text-sm text-orange-600">
                  {t.advancedAnalytics.metrics.perHour}
                </span>
              </div>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <DollarSign className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-purple-500 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {t.advancedAnalytics.metrics.totalProfit}
              </p>
              <p className="text-3xl font-bold text-purple-600">
                {formatters.currency(totalProfit)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span className="text-sm text-green-600">
                  {overallMargin.toFixed(1)}% {t.advancedAnalytics.metrics.profitMargin}
                </span>
              </div>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default MetricsOverview 