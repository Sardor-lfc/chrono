import React from 'react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { LineChart } from 'lucide-react'
import { TimeRangeValue } from '../types'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface PageHeaderProps {
  timeRange: TimeRangeValue
  onTimeRangeChange: (value: TimeRangeValue) => void
}

const PageHeader: React.FC<PageHeaderProps> = ({
  timeRange,
  onTimeRangeChange
}) => {
  const { t } = useTranslation()

  const handleChange = (value: string) => {
    onTimeRangeChange(value as TimeRangeValue)
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.advancedAnalytics.header.title}
          </h1>
          <p className="text-gray-600">
            {t.advancedAnalytics.header.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={handleChange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">{t.advancedAnalytics.timeRange.week}</SelectItem>
              <SelectItem value="month">{t.advancedAnalytics.timeRange.month}</SelectItem>
              <SelectItem value="quarter">{t.advancedAnalytics.timeRange.quarter}</SelectItem>
              <SelectItem value="year">{t.advancedAnalytics.timeRange.year}</SelectItem>
            </SelectContent>
          </Select>

          <Button className="gap-2">
            <LineChart className="h-4 w-4" />
            {t.advancedAnalytics.header.exportReport}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PageHeader
