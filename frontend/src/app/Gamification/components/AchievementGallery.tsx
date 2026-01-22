import React from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CheckCircle } from 'lucide-react'
import { Achievement } from '../types'
import { getIcon } from '../utils/iconMapper'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface AchievementGalleryProps {
  achievements: Achievement[]
}

const AchievementGallery: React.FC<AchievementGalleryProps> = ({ achievements }) => {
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

  const unlockedCount = achievements.filter(a => a.unlocked).length
  const inProgressCount = achievements.filter(a => !a.unlocked).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
          {t.gamification.achievementGallery.title}
        </h2>
        <div className="flex gap-2">
          <Badge
            variant="outline"
            style={{ borderColor: themeColors.primary, color: themeColors.primary }}
          >
            {unlockedCount} {t.gamification.achievementGallery.unlocked}
          </Badge>
          <Badge
            variant="outline"
            style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}
          >
            {inProgressCount} {t.gamification.achievementGallery.inProgress}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <Card key={achievement.id} className={`shadow-lg border-2 hover:shadow-xl transition-all ${
            achievement.unlocked ? getRarityColor(achievement.rarity) : 'border-gray-200 bg-gray-50'
          } ${achievement.unlocked ? 'hover:scale-105' : 'opacity-75'}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${
                  achievement.unlocked ? 'bg-white shadow-sm' : 'bg-gray-200'
                }`}>
                  <div className={achievement.unlocked ? '' : 'opacity-50'}>
                    {getIcon(achievement.iconKey)}
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={`${getRarityColor(achievement.rarity)} border`}>
                    {achievement.rarity}
                  </Badge>
                  {achievement.unlocked && (
                    <div className="text-sm font-bold text-green-600 mt-1">
                      +{achievement.pointsReward} XP
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-bold text-lg" style={{ color: themeColors.primary }}>
                  {achievement.title}
                </h3>
                <p className="text-sm" style={{ color: themeColors.secondary }}>
                  {achievement.description}
                </p>
              </div>

              {!achievement.unlocked && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm" style={{ color: themeColors.secondary }}>
                    <span>{t.gamification.achievementGallery.progress}</span>
                    <span>{achievement.currentProgress}/{achievement.targetValue}</span>
                  </div>
                  <Progress value={(achievement.currentProgress / achievement.targetValue) * 100} className="h-2" />
                </div>
              )}

              {achievement.unlocked && achievement.unlockedAt && (
                <div className="flex items-center gap-2 text-sm" style={{ color: themeColors.secondary }}>
                  <CheckCircle className="h-4 w-4" style={{ color: themeColors.accent }} />
                  {t.gamification.achievementGallery.unlockedOn} {formatDate(achievement.unlockedAt)}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default AchievementGallery 