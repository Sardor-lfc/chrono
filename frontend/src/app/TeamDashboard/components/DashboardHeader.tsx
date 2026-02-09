"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Activity } from 'lucide-react'
import { DashboardView } from '../types'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface DashboardHeaderProps {
  selectedView: DashboardView
  onViewChange: (view: DashboardView) => void
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ selectedView, onViewChange }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  return (
    <div className="mb-4 sm:mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2"
            style={{ color: getTextColor(themeColors.background) }}
          >
            {t.teamDashboard.header.title}
          </h1>
          <p className="text-sm sm:text-base" style={{ color: getSubtextColor(themeColors.background) }}>
            {t.teamDashboard.header.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-2 sm:-mt-6">
          <Button
            variant={selectedView === 'overview' ? 'default' : 'outline'}
            onClick={() => onViewChange('overview')}
            className="gap-2 w-full sm:w-auto"
            style={selectedView === 'overview' ? {
              backgroundColor: themeColors.primary,
              color: getTextColor(themeColors.primary),
              borderColor: themeColors.primary
            } : {
              borderColor: themeColors.accent,
              color: themeColors.primary
            }}
          >
            <Activity className="h-4 w-4" />
            {t.teamDashboard.header.overview}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default DashboardHeader 