"use client"

import React from 'react'
import { Brain, RefreshCw, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'

interface WellnessHeaderProps {
  lastUpdated: string
  onRefresh: () => void
}

export default function WellnessHeader({ lastUpdated, onRefresh }: WellnessHeaderProps) {
  const { themeColors } = useTheme()

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
      <div>
        <div className="flex items-center gap-3">
          <div
            className="p-1.5 sm:p-2 rounded-lg"
            style={{ backgroundColor: `${themeColors.primary}20` }}
          >
            <Brain className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: themeColors.primary }} />
          </div>
          <div>
            <h1
              className="text-xl sm:text-2xl font-bold"
              style={{ color: getTextColor(themeColors.background) }}
            >
              Team Wellness
            </h1>
            <p
              className="text-xs sm:text-sm"
              style={{ color: getSubtextColor(themeColors.background) }}
            >
              AI-powered burnout prediction and wellness monitoring
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className="text-xs"
          style={{ color: getSubtextColor(themeColors.background) }}
        >
          Last analyzed: {new Date(lastUpdated).toLocaleTimeString()}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          className="gap-2"
          style={{
            borderColor: `${themeColors.accent}50`,
            color: getTextColor(themeColors.background)
          }}
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
        <Button
          size="sm"
          className="gap-2"
          style={{
            backgroundColor: themeColors.primary,
            color: getTextColor(themeColors.primary)
          }}
        >
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>
    </div>
  )
}
