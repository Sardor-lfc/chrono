import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PieChart, BarChart3 } from 'lucide-react'
import { TimeCategoryDTO } from '@/lib/api'
import { getTimeAnalysisInsight } from '../utils'
import CategoryItem from './CategoryItem'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface TimeCategoriesProps {
  timeCategories: TimeCategoryDTO[]
  isLoading: boolean
}

const TimeCategories: React.FC<TimeCategoriesProps> = ({
  timeCategories,
  isLoading
}) => {
  const { t } = useTranslation()
  const hasData = timeCategories.length > 0
  const analysisMessage = getTimeAnalysisInsight(timeCategories, t)
  const buttonText = hasData
    ? t.advancedAnalytics.timeCategories.viewReport
    : t.advancedAnalytics.timeCategories.startTracking

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
          <span className="ml-2 text-sm text-gray-600">
            {t.advancedAnalytics.timeCategories.loading}
          </span>
        </div>
      )
    }

    if (!hasData) {
      return (
        <div className="text-center py-8 text-gray-500">
          <PieChart className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">{t.advancedAnalytics.timeCategories.noData}</p>
          <p className="text-xs text-gray-400 mt-1">
            {t.advancedAnalytics.timeCategories.noDataHint}
          </p>
        </div>
      )
    }

    return (
      <>
        <div className="space-y-3">
          {timeCategories.map((item, index) => (
            <CategoryItem key={index} item={item} />
          ))}
        </div>
        <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-amber-50 rounded-lg">
          <h5 className="text-sm font-semibold text-amber-800 mb-1">
            {t.advancedAnalytics.timeCategories.analysis}
          </h5>
          <p className="text-sm text-amber-700">{analysisMessage}</p>
        </div>
      </>
    )
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChart className="h-5 w-5" />
          {t.advancedAnalytics.timeCategories.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {renderContent()}

        <Button variant="outline" className="w-full mt-4 gap-2" disabled={isLoading}>
          <BarChart3 className="h-4 w-4" />
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  )
}

export default TimeCategories
