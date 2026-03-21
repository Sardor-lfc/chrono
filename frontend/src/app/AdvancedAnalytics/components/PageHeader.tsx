import React from 'react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { LineChart } from 'lucide-react'
import { TimeRangeValue } from '../types'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useTheme } from '@/contexts/ThemeContext'

interface PageHeaderProps {
  timeRange: TimeRangeValue
  onTimeRangeChange: (value: TimeRangeValue) => void
}

const PageHeader: React.FC<PageHeaderProps> = ({
  timeRange,
  onTimeRangeChange
}) => {
  const { t } = useTranslation()
  const { themeColors } = useTheme()

  const handleChange = (value: string) => {
    onTimeRangeChange(value as TimeRangeValue)
  }

  return (
    <div className="mb-4 sm:mb-6 md:mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2" style={{ color: themeColors.primary }}>
            {t.advancedAnalytics.header.title}
          </h1>
          <p className="text-sm sm:text-base" style={{ color: themeColors.secondary }}>
            {t.advancedAnalytics.header.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Select value={timeRange} onValueChange={handleChange}>
            <SelectTrigger className="w-32 sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">{t.advancedAnalytics.timeRange.week}</SelectItem>
              <SelectItem value="month">{t.advancedAnalytics.timeRange.month}</SelectItem>
              <SelectItem value="quarter">{t.advancedAnalytics.timeRange.quarter}</SelectItem>
              <SelectItem value="year">{t.advancedAnalytics.timeRange.year}</SelectItem>
            </SelectContent>
          </Select>

          <Button className="gap-2 text-sm">
            <LineChart className="h-4 w-4" />
            <span className="hidden sm:inline">{t.advancedAnalytics.header.exportReport}</span>
            <span className="sm:hidden">Export</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PageHeader
