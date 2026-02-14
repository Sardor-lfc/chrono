import React from 'react'
import { Trophy, Flame, Hash } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface UserStats {
  totalPoints: number
  rank: number
  currentStreak: number
}

interface GamificationHeaderProps {
  userStats: UserStats
}

const GamificationHeader: React.FC<GamificationHeaderProps> = ({ userStats }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const statItems = [
    { value: userStats.totalPoints.toLocaleString(), label: t.gamification.header.totalXp, icon: <Trophy className="h-4 w-4" /> },
    { value: `#${userStats.rank}`, label: t.gamification.header.teamRank, icon: <Hash className="h-4 w-4" /> },
    { value: userStats.currentStreak, label: t.gamification.header.dayStreak, icon: <Flame className="h-4 w-4" /> },
  ]

  return (
    <div
      className="border-b"
      style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: themeColors.primary + '15' }}
            >
              <Trophy className="h-5 w-5" style={{ color: themeColors.primary }} />
            </div>
            <div>
              <h1 className="text-xl font-semibold leading-tight" style={{ color: themeColors.primary }}>
                {t.gamification.header.title}
              </h1>
              <p className="text-sm" style={{ color: themeColors.secondary }}>
                {t.gamification.header.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-1">
            {statItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2 rounded-lg flex-1 sm:flex-none"
                style={{ backgroundColor: themeColors.background }}
              >
                <span style={{ color: themeColors.secondary }}>{item.icon}</span>
                <div className="min-w-0">
                  <div className="text-base font-semibold leading-tight" style={{ color: themeColors.primary }}>
                    {item.value}
                  </div>
                  <div className="text-[11px] leading-tight" style={{ color: themeColors.secondary }}>
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GamificationHeader
