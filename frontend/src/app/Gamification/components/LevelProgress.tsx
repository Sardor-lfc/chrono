import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface LevelProgressProps {
  level: number
  totalPoints: number
  nextLevelPoints: number
}

const LevelProgress: React.FC<LevelProgressProps> = ({ level, totalPoints, nextLevelPoints }) => {
  const progressPercentage = (totalPoints / nextLevelPoints) * 100
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  return (
    <Card
      className="shadow-lg border-0 text-white"
      style={{
        background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.accent})`
      }}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">
              {t.gamification.level.title} {level}
            </CardTitle>
            <CardDescription className="text-white/80">
              {nextLevelPoints - totalPoints} {t.gamification.level.xpToNext}
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{totalPoints}</div>
            <div className="text-sm text-white/80">{t.gamification.level.totalXp}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>{t.gamification.level.progressTo} {level + 1}</span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <Progress
            value={progressPercentage}
            className="h-3 bg-white/20"
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default LevelProgress 