import React from 'react'
import { Trophy } from 'lucide-react'
import { ThemeColors, Achievement } from './types'
import SummaryCard from './SummaryCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

// shows badges/achievements earned this week

interface AchievementsCardProps {
  achievements: Achievement[]
  themeColors: ThemeColors
}

export default function AchievementsCard({ achievements, themeColors }: AchievementsCardProps) {
  const { t } = useTranslation()
  return (
    <SummaryCard title={t.dashboard.weeklySummary.achievements} icon={Trophy} themeColors={themeColors}>
      <div className="space-y-2">
        {achievements.map((achievement, index) => (
          <AchievementItem
            key={index}
            achievement={achievement}
            themeColors={themeColors}
          />
        ))}
      </div>
    </SummaryCard>
  )
}

// single achievement row
function AchievementItem({
  achievement,
  themeColors
}: {
  achievement: Achievement
  themeColors: ThemeColors
}) {
  const rarityClasses = getRarityClasses(achievement.rarity)

  return (
    <div
      className="flex items-center gap-3 p-2 rounded-lg"
      style={{ backgroundColor: themeColors.background }}
    >
      {/* emoji icon */}
      <span className="text-xl">{achievement.icon}</span>

      {/* name and description */}
      <div className="flex-1 min-w-0">
        <p
          className="font-medium text-sm truncate"
          style={{ color: themeColors.primary }}
        >
          {achievement.name}
        </p>
        <p
          className="text-xs truncate"
          style={{ color: themeColors.secondary }}
        >
          {achievement.description}
        </p>
      </div>

      {/* rarity badge */}
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${rarityClasses}`}>
        {achievement.rarity}
      </span>
    </div>
  )
}

// tailwind classes for each rarity level
function getRarityClasses(rarity: Achievement['rarity']): string {
  const classes: Record<Achievement['rarity'], string> = {
    common: 'bg-gray-500/20 text-gray-600',
    rare: 'bg-blue-500/20 text-blue-600',
    epic: 'bg-purple-500/20 text-purple-600',
    legendary: 'bg-amber-500/20 text-amber-600'
  }
  return classes[rarity]
}
