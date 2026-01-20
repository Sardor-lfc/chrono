import React from 'react'
import { Flame } from 'lucide-react'
import { ThemeColors, Streak } from './types'
import SummaryCard from './SummaryCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

// shows your current streak and progress this week

interface StreakCardProps {
  streak: Streak
  themeColors: ThemeColors
}

// how many days logged this week (could come from props later)
const DAYS_LOGGED_THIS_WEEK = 5
const DAYS_IN_WEEK = 7

export default function StreakCard({ streak, themeColors }: StreakCardProps) {
  const { t } = useTranslation()
  return (
    <SummaryCard title={t.dashboard.weeklySummary.streak.title} icon={Flame} themeColors={themeColors}>
      {/* main streak display */}
      <div className="flex items-center gap-4">
        <StreakBadge count={streak.current} />
        <StreakInfo streak={streak} themeColors={themeColors} />
      </div>

      {/* weekly progress bar */}
      <WeeklyProgress
        daysLogged={DAYS_LOGGED_THIS_WEEK}
        totalDays={DAYS_IN_WEEK}
        themeColors={themeColors}
      />
    </SummaryCard>
  )
}

// the big circle with your streak number
function StreakBadge({ count }: { count: number }) {
  return (
    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-orange-500/20">
      <span className="text-2xl font-bold text-orange-500">
        {count}
      </span>
    </div>
  )
}

// streak type and longest streak text
function StreakInfo({ streak, themeColors }: { streak: Streak; themeColors: ThemeColors }) {
  const { t } = useTranslation()
  return (
    <div>
      <p className="font-medium" style={{ color: themeColors.primary }}>
        {streak.type} {t.dashboard.weeklySummary.streak.streakType}
      </p>
      <p className="text-sm" style={{ color: themeColors.secondary }}>
        {t.dashboard.weeklySummary.streak.longest}: {streak.longest} {t.dashboard.weeklySummary.streak.days}
      </p>
    </div>
  )
}

// progress bar showing days logged this week
function WeeklyProgress({
  daysLogged,
  totalDays,
  themeColors
}: {
  daysLogged: number
  totalDays: number
  themeColors: ThemeColors
}) {
  const { t } = useTranslation()
  return (
    <>
      {/* the bars */}
      <div className="flex items-center gap-1 mt-3">
        {Array.from({ length: totalDays }).map((_, index) => (
          <div
            key={index}
            className="flex-1 h-2 rounded-full"
            style={{
              backgroundColor: index < daysLogged
                ? '#f97316'  // orange for logged days
                : `${themeColors.secondary}30`  // faded for future days
            }}
          />
        ))}
      </div>

      {/* label below */}
      <p
        className="text-xs text-center mt-1"
        style={{ color: themeColors.secondary }}
      >
        {daysLogged}/{totalDays} {t.dashboard.weeklySummary.streak.daysThisWeek}
      </p>
    </>
  )
}
