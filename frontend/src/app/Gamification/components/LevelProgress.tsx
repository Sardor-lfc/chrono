import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowUp } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface LevelProgressProps {
  level: number
  totalPoints: number
  nextLevelPoints: number
}

const LevelProgress: React.FC<LevelProgressProps> = ({ level, totalPoints, nextLevelPoints }) => {
  const pct = Math.min((totalPoints / nextLevelPoints) * 100, 100)
  const remaining = nextLevelPoints - totalPoints
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  return (
    <Card
      className="border overflow-hidden"
      style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
    >
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row">
          <div
            className="px-5 py-5 sm:px-6 sm:py-6 sm:w-48 flex sm:flex-col items-center sm:items-start justify-between sm:justify-center gap-1 shrink-0"
            style={{ backgroundColor: themeColors.primary + '0A' }}
          >
            <div className="text-sm font-medium" style={{ color: themeColors.secondary }}>
              {t.gamification.level.title}
            </div>
            <div className="text-4xl sm:text-5xl font-bold leading-none" style={{ color: themeColors.primary }}>
              {level}
            </div>
          </div>

          <div className="flex-1 px-5 py-4 sm:px-6 sm:py-5 flex flex-col justify-center gap-3">
            <div className="flex items-center justify-between text-sm">
              <span style={{ color: themeColors.secondary }}>
                {totalPoints.toLocaleString()} / {nextLevelPoints.toLocaleString()} XP
              </span>
              <span className="flex items-center gap-1 font-medium" style={{ color: themeColors.primary }}>
                <ArrowUp className="h-3.5 w-3.5" />
                {remaining.toLocaleString()} {t.gamification.level.xpToNext}
              </span>
            </div>
            <Progress value={pct} className="h-2.5" />
            <div className="flex items-center justify-between text-xs" style={{ color: themeColors.secondary }}>
              <span>{t.gamification.level.progressTo} {level + 1}</span>
              <span>{Math.round(pct)}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default LevelProgress
