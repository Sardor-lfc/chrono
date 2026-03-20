import React from 'react'
import { Flame, Trophy } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface StreakTrackingProps {
  currentStreak: number
  longestStreak: number
}

const StreakTracking: React.FC<StreakTrackingProps> = ({ currentStreak, longestStreak }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold" style={{ color: themeColors.primary }}>
        {t.gamification.streaks.title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div
          className="rounded-lg border p-5 sm:p-6 text-center"
          style={{ backgroundColor: themeColors.primary + '08', borderColor: themeColors.primary + '25' }}
        >
          <Flame className="h-6 w-6 mx-auto mb-3" style={{ color: themeColors.primary }} />
          <div className="text-4xl sm:text-5xl font-bold mb-1" style={{ color: themeColors.primary }}>
            {currentStreak}
          </div>
          <div className="text-sm font-medium mb-2" style={{ color: themeColors.primary }}>
            {t.gamification.streaks.days}
          </div>
          <div className="text-xs" style={{ color: themeColors.secondary }}>
            {t.gamification.streaks.currentStreak}
          </div>
        </div>

        <div
          className="rounded-lg border p-5 sm:p-6 text-center"
          style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
        >
          <Trophy className="h-6 w-6 mx-auto mb-3" style={{ color: themeColors.accent }} />
          <div className="text-4xl sm:text-5xl font-bold mb-1" style={{ color: themeColors.primary }}>
            {longestStreak}
          </div>
          <div className="text-sm font-medium mb-2" style={{ color: themeColors.primary }}>
            {t.gamification.streaks.days}
          </div>
          <div className="text-xs" style={{ color: themeColors.secondary }}>
            {t.gamification.streaks.personalBest}
          </div>
        </div>
      </div>

      <div
        className="rounded-lg border"
        style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
      >
        <div className="px-5 py-4 border-b" style={{ borderColor: themeColors.border }}>
          <h3 className="text-sm font-semibold" style={{ color: themeColors.primary }}>
            {t.gamification.streaks.calendar}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: themeColors.secondary }}>
            {t.gamification.streaks.calendarDesc}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {Array.from({ length: 30 }, (_, i) => {
              const isActive = i < 15
              const isPartial = i >= 15 && i < 25
              let bg = themeColors.border + '40'
              let fg = themeColors.secondary
              if (isActive) { bg = themeColors.accent + '20'; fg = themeColors.accent }
              if (isPartial) { bg = themeColors.accent + '20'; fg = themeColors.accent }

              return (
                <div
                  key={i}
                  className="aspect-square rounded-md flex items-center justify-center text-xs font-medium"
                  style={{ backgroundColor: bg, color: fg }}
                >
                  {30 - i}
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs" style={{ color: themeColors.secondary }}>
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: themeColors.accent + '40' }} />
              {t.gamification.streaks.activeDay}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: themeColors.accent + '60' }} />
              {t.gamification.streaks.partialDay}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: themeColors.border }} />
              {t.gamification.streaks.restDay}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StreakTracking
