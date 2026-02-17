import React from 'react'
import { Flame, Award, TrendingUp, Zap } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface QuickStatsProps {
  currentStreak: number
  totalAchievements: number
  weeklyScore: number
  productivity: number
}

const QuickStats: React.FC<QuickStatsProps> = ({
  currentStreak,
  totalAchievements,
  weeklyScore,
  productivity
}) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const stats = [
    { icon: Flame, value: currentStreak, label: t.gamification.stats.currentStreak },
    { icon: Award, value: totalAchievements, label: t.gamification.stats.achievements },
    { icon: TrendingUp, value: weeklyScore, label: t.gamification.stats.weeklyScore },
    { icon: Zap, value: `${productivity}%`, label: t.gamification.stats.productivity },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon
        return (
          <div
            key={i}
            className="rounded-lg border px-3 py-3 sm:px-4 sm:py-4"
            style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
          >
            <div className="flex items-center gap-3">
              <div
                className="h-9 w-9 rounded-md flex items-center justify-center shrink-0"
                style={{ backgroundColor: themeColors.primary + '10' }}
              >
                <Icon className="h-4.5 w-4.5" style={{ color: themeColors.primary }} />
              </div>
              <div className="min-w-0">
                <div className="text-xl font-semibold leading-tight" style={{ color: themeColors.primary }}>
                  {stat.value}
                </div>
                <div className="text-xs truncate" style={{ color: themeColors.secondary }}>
                  {stat.label}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default QuickStats
