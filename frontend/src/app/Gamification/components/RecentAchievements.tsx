import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from 'lucide-react'
import { Achievement } from '../types'
import { getIcon } from '../utils/iconMapper'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface RecentAchievementsProps {
  achievements: Achievement[]
}

const rarityStyles: Record<string, { bg: string; text: string; border: string }> = {
  common:    { bg: '#F3F4F6', text: '#4B5563', border: '#D1D5DB' },
  rare:      { bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' },
  epic:      { bg: '#F5F3FF', text: '#7C3AED', border: '#C4B5FD' },
  legendary: { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
}

const RecentAchievements: React.FC<RecentAchievementsProps> = ({ achievements }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const formatDate = (value?: string) => {
    if (!value) return ''
    try { return new Date(value).toLocaleDateString() }
    catch { return value }
  }

  const recentAchievements = achievements.filter(a => a.unlocked).slice(0, 3)

  if (recentAchievements.length === 0) return null

  return (
    <div
      className="rounded-lg border"
      style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
    >
      <div className="px-3 py-3 sm:px-5 sm:py-4 border-b" style={{ borderColor: themeColors.border }}>
        <h3 className="flex items-center gap-2 text-sm font-semibold" style={{ color: themeColors.primary }}>
          <Sparkles className="h-4 w-4" style={{ color: themeColors.accent }} />
          {t.gamification.recentAchievements.title}
        </h3>
      </div>

      <div className="divide-y" style={{ borderColor: themeColors.border }}>
        {recentAchievements.map((a) => {
          const rs = rarityStyles[a.rarity] || rarityStyles.common
          return (
            <div key={a.id} className="flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2.5 sm:py-3.5">
              <div
                className="h-10 w-10 rounded-md flex items-center justify-center shrink-0"
                style={{ backgroundColor: rs.bg, border: `1px solid ${rs.border}` }}
              >
                {getIcon(a.iconKey)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate" style={{ color: themeColors.primary }}>
                  {a.title}
                </div>
                <div className="text-xs truncate" style={{ color: themeColors.secondary }}>
                  {a.description}
                </div>
              </div>
              <div className="text-right shrink-0">
                <Badge
                  className="text-xs font-medium border"
                  style={{ backgroundColor: themeColors.accent + '12', color: themeColors.accent, borderColor: themeColors.accent + '30' }}
                >
                  +{a.pointsReward} XP
                </Badge>
                <div className="text-[11px] mt-1" style={{ color: themeColors.secondary }}>
                  {formatDate(a.unlockedAt)}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RecentAchievements
