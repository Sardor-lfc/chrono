import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Plus, Users, Clock } from 'lucide-react'
import { Challenge } from '../types'
import { getIcon } from '../utils/iconMapper'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ActiveChallengesProps {
  challenges: Challenge[]
}

const difficultyColors: Record<string, { bg: string; text: string; border: string }> = {
  easy:   { bg: '#ECFDF5', text: '#059669', border: '#A7F3D0' },
  medium: { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
  hard:   { bg: '#FEF2F2', text: '#DC2626', border: '#FECACA' },
}

const ActiveChallenges: React.FC<ActiveChallengesProps> = ({ challenges }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const getExpiresIn = (endDate: string) => {
    const diff = new Date(endDate).getTime() - Date.now()
    if (isNaN(diff) || diff <= 0) return t.gamification.challenges.expired

    const mins = Math.floor(diff / 60000)
    if (mins < 60) return `${mins}m`
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return `${hrs}h`
    return `${Math.floor(hrs / 24)}d`
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold" style={{ color: themeColors.primary }}>
          {t.gamification.challenges.title}
        </h2>
        <Button
          size="sm"
          className="gap-1.5 text-sm h-8"
          style={{ backgroundColor: themeColors.primary, color: '#fff' }}
        >
          <Plus className="h-3.5 w-3.5" />
          {t.gamification.challenges.joinChallenge}
        </Button>
      </div>

      <div className="space-y-3">
        {challenges.map((c) => {
          const pct = Math.min((c.currentProgress / c.targetValue) * 100, 100)
          const dc = difficultyColors[c.difficulty] || difficultyColors.easy
          const expiry = getExpiresIn(c.endDate)

          return (
            <div
              key={c.id}
              className="rounded-lg border"
              style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
            >
              <div className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-3 mb-4">
                  <div
                    className="h-9 w-9 rounded-md flex items-center justify-center shrink-0"
                    style={{ backgroundColor: themeColors.primary + '10' }}
                  >
                    {getIcon(c.iconKey, 'h-4 w-4')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-sm" style={{ color: themeColors.primary }}>
                          {c.title}
                        </h3>
                        <p className="text-xs mt-0.5" style={{ color: themeColors.secondary }}>
                          {c.description}
                        </p>
                      </div>
                      <Badge
                        className="text-[11px] font-medium border shrink-0"
                        style={{ backgroundColor: dc.bg, color: dc.text, borderColor: dc.border }}
                      >
                        {c.difficulty}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs" style={{ color: themeColors.secondary }}>
                    <span>{t.gamification.challenges.progress}</span>
                    <span className="font-medium">{c.currentProgress}/{c.targetValue}</span>
                  </div>
                  <Progress value={pct} className="h-2" />
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs mb-4" style={{ color: themeColors.secondary }}>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" /> {c.participants} {t.gamification.challenges.type === 'Type' ? 'joined' : ''}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {expiry}
                  </span>
                  <span className="font-semibold" style={{ color: themeColors.accent }}>
                    +{c.rewardPoints} XP
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 h-8 text-xs"
                    disabled={c.completed}
                    style={!c.completed ? { backgroundColor: themeColors.primary, color: '#fff' } : {}}
                  >
                    {c.completed ? t.gamification.challenges.completed : t.gamification.challenges.continueChallenge}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs"
                    style={{ borderColor: themeColors.border, color: themeColors.primary }}
                  >
                    {t.gamification.challenges.viewDetails}
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ActiveChallenges
