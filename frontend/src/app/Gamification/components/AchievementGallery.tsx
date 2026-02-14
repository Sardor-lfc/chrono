import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, Lock } from 'lucide-react'
import { Achievement } from '../types'
import { getIcon } from '../utils/iconMapper'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface AchievementGalleryProps {
  achievements: Achievement[]
}

const rarityStyles: Record<string, { bg: string; text: string; border: string; label: string }> = {
  common:    { bg: '#F3F4F6', text: '#4B5563', border: '#D1D5DB', label: 'Common' },
  rare:      { bg: '#EFF6FF', text: '#2563EB', border: '#93C5FD', label: 'Rare' },
  epic:      { bg: '#F5F3FF', text: '#7C3AED', border: '#A78BFA', label: 'Epic' },
  legendary: { bg: '#FFFBEB', text: '#D97706', border: '#FCD34D', label: 'Legendary' },
}

const AchievementGallery: React.FC<AchievementGalleryProps> = ({ achievements }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const formatDate = (value?: string) => {
    if (!value) return ''
    try { return new Date(value).toLocaleDateString() }
    catch { return value }
  }

  const unlockedCount = achievements.filter(a => a.unlocked).length
  const lockedCount = achievements.filter(a => !a.unlocked).length

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h2 className="text-lg font-semibold" style={{ color: themeColors.primary }}>
          {t.gamification.achievementGallery.title}
        </h2>
        <div className="flex gap-2 text-xs">
          <span
            className="px-2.5 py-1 rounded-md font-medium"
            style={{ backgroundColor: themeColors.accent + '12', color: themeColors.accent }}
          >
            {unlockedCount} {t.gamification.achievementGallery.unlocked}
          </span>
          <span
            className="px-2.5 py-1 rounded-md font-medium"
            style={{ backgroundColor: themeColors.secondary + '15', color: themeColors.secondary }}
          >
            {lockedCount} {t.gamification.achievementGallery.inProgress}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {achievements.map((a) => {
          const rs = rarityStyles[a.rarity] || rarityStyles.common
          const progressPct = a.targetValue ? (a.currentProgress / a.targetValue) * 100 : 0

          return (
            <div
              key={a.id}
              className="rounded-lg border p-4 transition-colors"
              style={{
                backgroundColor: a.unlocked ? themeColors.cardBg : themeColors.background,
                borderColor: a.unlocked ? rs.border : themeColors.border,
                opacity: a.unlocked ? 1 : 0.8,
              }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div
                  className="h-10 w-10 rounded-md flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: a.unlocked ? rs.bg : themeColors.border + '60',
                  }}
                >
                  {a.unlocked
                    ? getIcon(a.iconKey)
                    : <Lock className="h-4 w-4" style={{ color: themeColors.secondary }} />
                  }
                </div>
                <Badge
                  className="text-[11px] font-medium border shrink-0"
                  style={{ backgroundColor: rs.bg, color: rs.text, borderColor: rs.border }}
                >
                  {a.rarity}
                </Badge>
              </div>

              <div className="mb-3">
                <h3 className="font-semibold text-sm mb-0.5" style={{ color: themeColors.primary }}>
                  {a.title}
                </h3>
                <p className="text-xs leading-relaxed line-clamp-2" style={{ color: themeColors.secondary }}>
                  {a.description}
                </p>
              </div>

              {a.unlocked ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: themeColors.accent }}>
                    <CheckCircle className="h-3.5 w-3.5" />
                    {formatDate(a.unlockedAt)}
                  </div>
                  <span className="text-xs font-semibold" style={{ color: themeColors.primary }}>
                    +{a.pointsReward} XP
                  </span>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px]" style={{ color: themeColors.secondary }}>
                    <span>{t.gamification.achievementGallery.progress}</span>
                    <span>{a.currentProgress}/{a.targetValue}</span>
                  </div>
                  <Progress value={Math.min(progressPct, 100)} className="h-1.5" />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AchievementGallery
