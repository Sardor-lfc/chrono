import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface Props {
  totalHours: number
  hourlyRate: number
}

const TimesheetSummary: React.FC<Props> = ({ totalHours, hourlyRate }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()
  const textColor = getTextColor(themeColors.background)

  return (
    <div
      className="p-4 rounded-lg"
      style={{
        backgroundColor: getBorderColor(themeColors.secondary, '15'),
        border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
      }}
    >
      <div className="flex justify-between items-center">
        <span className="font-medium text-sm sm:text-base" style={{ color: textColor }}>
          {t.clientPortal.addTimesheetForm.totalHours}
        </span>
        <span className="text-xl sm:text-2xl font-bold" style={{ color: themeColors.primary }}>
          {totalHours}h
        </span>
      </div>
      <div className="flex justify-between items-center mt-2">
        <span className="font-medium text-sm sm:text-base" style={{ color: textColor }}>
          {t.clientPortal.addTimesheetForm.totalAmount}
        </span>
        <span className="text-xl sm:text-2xl font-bold" style={{ color: themeColors.accent }}>
          ${(totalHours * hourlyRate).toFixed(2)}
        </span>
      </div>
    </div>
  )
}

export default TimesheetSummary
