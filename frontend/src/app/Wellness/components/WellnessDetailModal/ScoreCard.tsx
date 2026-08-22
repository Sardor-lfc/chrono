"use client"

import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor } from '@/app/Settings/utils/themeUtils'

interface ScoreCardProps {
  score: number
  previousScore: number
  scoreColor: string
  trackedHours: number
  loggedDays: number
}

export default function ScoreCard({ score, previousScore, scoreColor, trackedHours, loggedDays }: ScoreCardProps) {
  const { themeColors } = useTheme()
  const scoreChange = score - previousScore

  return (
    <div
      className="rounded-xl p-5"
      style={{
        backgroundColor: `${scoreColor}10`,
        border: `1px solid ${scoreColor}30`
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className="font-medium"
          style={{ color: getTextColor(themeColors.background) }}
        >
          Wellness Score This Week
        </span>
        <div className="flex items-center gap-3">
          <span
            className="text-4xl font-bold"
            style={{ color: scoreColor }}
          >
            {score}
          </span>
          <div className={`flex items-center gap-1 text-sm ${scoreChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {scoreChange >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span>{scoreChange >= 0 ? '+' : ''}{scoreChange} from last week</span>
          </div>
        </div>
      </div>
      <Progress value={score} className="h-3" />
      <p className="text-xs mt-2 opacity-70" style={{ color: getTextColor(themeColors.background) }}>
        Built from {trackedHours}h across {loggedDays} day{loggedDays === 1 ? '' : 's'}
      </p>
    </div>
  )
}
