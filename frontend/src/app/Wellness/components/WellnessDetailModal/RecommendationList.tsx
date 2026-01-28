"use client"

import React from 'react'
import { Lightbulb } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor } from '@/app/Settings/utils/themeUtils'

interface RecommendationListProps {
  recommendations: string[]
}

export default function RecommendationList({ recommendations }: RecommendationListProps) {
  const { themeColors } = useTheme()

  return (
    <div
      className="rounded-xl p-5"
      style={{
        backgroundColor: `${themeColors.primary}10`,
        border: `1px solid ${themeColors.primary}30`
      }}
    >
      <h3
        className="font-semibold mb-4 flex items-center gap-2"
        style={{ color: themeColors.primary }}
      >
        <Lightbulb className="h-5 w-5" />
        AI Recommendations
      </h3>
      <ul className="space-y-2">
        {recommendations.map((rec, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm"
            style={{ color: getTextColor(themeColors.background) }}
          >
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium shrink-0"
              style={{
                backgroundColor: themeColors.primary,
                color: getTextColor(themeColors.primary)
              }}
            >
              {i + 1}
            </span>
            {rec}
          </li>
        ))}
      </ul>
    </div>
  )
}
