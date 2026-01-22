import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Plus, Users } from 'lucide-react'
import { Challenge } from '../types'
import { getIcon } from '../utils/iconMapper'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ActiveChallengesProps {
  challenges: Challenge[]
}

const ActiveChallenges: React.FC<ActiveChallengesProps> = ({ challenges }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const getExpiresIn = (endDate: string) => {
    const now = new Date()
    const target = new Date(endDate)
    const diff = target.getTime() - now.getTime()

    if (Number.isNaN(diff) || diff <= 0) {
      return t.gamification.challenges.expired
    }

    const minutes = Math.floor(diff / (1000 * 60))
    if (minutes < 60) return `${minutes}m`

    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h`

    const days = Math.floor(hours / 24)
    return `${days}d`
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-50 border-green-200'
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'hard': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
          {t.gamification.challenges.title}
        </h2>
        <Button
          className="gap-2"
          style={{ backgroundColor: themeColors.primary, color: '#fff' }}
        >
          <Plus className="h-4 w-4" />
          {t.gamification.challenges.joinChallenge}
        </Button>
      </div>

      <div className="space-y-4">
        {challenges.map((challenge) => {
          const progressRatio = (challenge.currentProgress / challenge.targetValue) * 100
          const expiresIn = getExpiresIn(challenge.endDate)
          const rewardLabel = `+${challenge.rewardPoints} XP`

          return (
            <Card
              key={challenge.id}
              className="shadow-lg border-0 hover:shadow-xl transition-shadow"
              style={{ backgroundColor: themeColors.background }}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg" style={{ color: themeColors.primary }}>
                      {challenge.title}
                    </CardTitle>
                    <CardDescription style={{ color: themeColors.secondary }}>
                      {challenge.description}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`${getDifficultyColor(challenge.difficulty)} border`}>
                      {challenge.difficulty}
                    </Badge>
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{ backgroundColor: themeColors.primary + '20', color: themeColors.primary }}
                    >
                      {getIcon(challenge.iconKey, 'h-4 w-4')}
                    </span>
                    <Badge
                      variant="outline"
                      className="gap-1"
                      style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}
                    >
                      <Users className="h-3 w-3" />
                      {challenge.participants}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm" style={{ color: themeColors.secondary }}>
                    <span>{t.gamification.challenges.progress}</span>
                    <span>{challenge.currentProgress}/{challenge.targetValue}</span>
                  </div>
                  <Progress value={Math.min(progressRatio, 100)} className="h-3" />
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p style={{ color: themeColors.secondary }}>{t.gamification.challenges.type}</p>
                    <p className="font-semibold capitalize" style={{ color: themeColors.primary }}>
                      {challenge.type}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: themeColors.secondary }}>{t.gamification.challenges.expiresIn}</p>
                    <p className="font-semibold" style={{ color: themeColors.primary }}>
                      {expiresIn}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: themeColors.secondary }}>{t.gamification.challenges.reward}</p>
                    <p className="font-semibold" style={{ color: themeColors.accent }}>
                      {rewardLabel}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    disabled={challenge.completed}
                    style={!challenge.completed ? { backgroundColor: themeColors.primary, color: '#fff' } : {}}
                  >
                    {challenge.completed ? t.gamification.challenges.completed : t.gamification.challenges.continueChallenge}
                  </Button>
                  <Button
                    variant="outline"
                    style={{ borderColor: themeColors.primary, color: themeColors.primary }}
                  >
                    {t.gamification.challenges.viewDetails}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default ActiveChallenges 