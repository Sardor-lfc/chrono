import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
        {t.gamification.streaks.title}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card
          className="shadow-lg border-0 text-white"
          style={{
            background: `linear-gradient(135deg, ${themeColors.accent}, ${themeColors.primary})`
          }}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-6 w-6" />
              {t.gamification.streaks.currentStreak}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-6xl font-bold mb-2">{currentStreak}</div>
              <div className="text-xl">{t.gamification.streaks.days}</div>
              <p className="text-white/80 mt-4">
                {t.gamification.streaks.keepItUp}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0" style={{ backgroundColor: themeColors.background }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-6 w-6" style={{ color: themeColors.accent }} />
              <span style={{ color: themeColors.primary }}>{t.gamification.streaks.personalBest}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-6xl font-bold mb-2" style={{ color: themeColors.primary }}>
                {longestStreak}
              </div>
              <div className="text-xl" style={{ color: themeColors.secondary }}>
                {t.gamification.streaks.days}
              </div>
              <p className="mt-4" style={{ color: themeColors.secondary }}>
                {t.gamification.streaks.longestRecord}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-0" style={{ backgroundColor: themeColors.background }}>
        <CardHeader>
          <CardTitle style={{ color: themeColors.primary }}>
            {t.gamification.streaks.calendar}
          </CardTitle>
          <CardDescription style={{ color: themeColors.secondary }}>
            {t.gamification.streaks.calendarDesc}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 30 }, (_, i) => (
              <div
                key={i}
                className={`h-8 w-8 rounded-lg flex items-center justify-center text-sm font-medium ${
                  i < 15 ? 'bg-green-100 text-green-700' :
                  i < 25 ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-400'
                }`}
              >
                {30 - i}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-green-100 rounded"></div>
              <span>{t.gamification.streaks.activeDay}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-orange-100 rounded"></div>
              <span>{t.gamification.streaks.partialDay}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-gray-100 rounded"></div>
              <span>{t.gamification.streaks.restDay}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default StreakTracking 