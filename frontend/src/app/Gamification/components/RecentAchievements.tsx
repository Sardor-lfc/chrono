import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from 'lucide-react'
import { Achievement } from '../types'
import { getIcon } from '../utils/iconMapper'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface RecentAchievementsProps {
  achievements: Achievement[]
}

const RecentAchievements: React.FC<RecentAchievementsProps> = ({ achievements }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const formatDate = (value?: string) => {
    if (!value) return ''
    try {
      return new Date(value).toLocaleDateString()
    } catch (err) {
      return value
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50 text-gray-700'
      case 'rare': return 'border-blue-300 bg-blue-50 text-blue-700'
      case 'epic': return 'border-purple-300 bg-purple-50 text-purple-700'
      case 'legendary': return 'border-yellow-300 bg-yellow-50 text-yellow-700'
      default: return 'border-gray-300 bg-gray-50 text-gray-700'
    }
  }

  const recentAchievements = achievements
    .filter(a => a.unlocked)
    .slice(0, 3)

  return (
    <Card className="shadow-lg border-0" style={{ backgroundColor: themeColors.background }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" style={{ color: themeColors.accent }} />
          <span style={{ color: themeColors.primary }}>{t.gamification.recentAchievements.title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentAchievements.map((achievement) => (
            <div
              key={achievement.id}
              className="flex items-center gap-4 p-4 rounded-lg"
              style={{ backgroundColor: themeColors.primary + '10' }}
            >
              <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${getRarityColor(achievement.rarity)}`}>
                {getIcon(achievement.iconKey)}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold" style={{ color: themeColors.primary }}>
                  {achievement.title}
                </h4>
                <p className="text-sm" style={{ color: themeColors.secondary }}>
                  {achievement.description}
                </p>
              </div>
              <div className="text-right">
                <Badge
                  className="border"
                  style={{
                    backgroundColor: themeColors.accent + '20',
                    color: themeColors.accent,
                    borderColor: themeColors.accent
                  }}
                >
                  +{achievement.pointsReward} XP
                </Badge>
                <p className="text-xs mt-1" style={{ color: themeColors.secondary }}>
                  {formatDate(achievement.unlockedAt)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default RecentAchievements 