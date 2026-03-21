import React from 'react'
import { Button } from '@/components/ui/button'
import { PieChart, BarChart3 } from 'lucide-react'
import { TimeCategoryDTO } from '@/lib/api'
import { getTimeAnalysisInsight } from '../utils'
import CategoryItem from './CategoryItem'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useTheme } from '@/contexts/ThemeContext'

interface TimeCategoriesProps {
  timeCategories: TimeCategoryDTO[]
  isLoading: boolean
}

const TimeCategories: React.FC<TimeCategoriesProps> = ({
  timeCategories,
  isLoading
}) => {
  const { t } = useTranslation()
  const { themeColors } = useTheme()
  const hasData = timeCategories.length > 0
  const analysisMessage = getTimeAnalysisInsight(timeCategories, t)
  const buttonText = hasData
    ? t.advancedAnalytics.timeCategories.viewReport
    : t.advancedAnalytics.timeCategories.startTracking

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-8">
          <div
            className="animate-spin rounded-full h-8 w-8 border-b-2"
            style={{ borderColor: themeColors.primary }}
          />
          <span className="ml-2 text-sm" style={{ color: themeColors.secondary }}>
            {t.advancedAnalytics.timeCategories.loading}
          </span>
        </div>
      )
    }

    if (!hasData) {
      return (
        <div className="text-center py-8" style={{ color: themeColors.secondary }}>
          <PieChart className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">{t.advancedAnalytics.timeCategories.noData}</p>
          <p className="text-xs mt-1 opacity-60">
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
        <div
          className="mt-3 sm:mt-4 p-2.5 sm:p-3 rounded-lg"
          style={{ backgroundColor: themeColors.accent + '10' }}
        >
          <h5 className="text-sm font-semibold mb-1" style={{ color: themeColors.accent }}>
            {t.advancedAnalytics.timeCategories.analysis}
          </h5>
          <p className="text-sm" style={{ color: themeColors.secondary }}>
            {analysisMessage}
          </p>
        </div>
      </>
    )
  }

  return (
    <div
      className="rounded-xl"
      style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
    >
      <div className="p-4 sm:p-5 border-b" style={{ borderColor: themeColors.border }}>
        <h3 className="flex items-center gap-2 font-semibold" style={{ color: themeColors.primary }}>
          <PieChart className="h-5 w-5" />
          {t.advancedAnalytics.timeCategories.title}
        </h3>
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        {renderContent()}

        <Button variant="outline" className="w-full mt-4 gap-2" disabled={isLoading}>
          <BarChart3 className="h-4 w-4" />
          {buttonText}
        </Button>
      </div>
    </div>
  )
}

export default TimeCategories
