import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Crown, Medal, Star, Flame, TrendingUp, Settings, Eye, EyeOff } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface TeamMember {
  id: string
  name: string
  avatar: string
  score: number
  rank: number
  badges: string[]
  streak: number
  weeklyHours: number
  trend: 'up' | 'down' | 'stable'
}

interface TeamLeaderboardProps {
  teamMembers: TeamMember[]
  loading: boolean
  error: string | null
  leaderboardVisible: boolean
  onToggleVisibility: () => void
}

const TeamLeaderboard: React.FC<TeamLeaderboardProps> = ({
  teamMembers,
  loading,
  error,
  leaderboardVisible,
  onToggleVisibility
}) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down': return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
      default: return <div className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
          {t.gamification.leaderboard.title}
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleVisibility}
            className="gap-2"
            style={{ borderColor: themeColors.primary, color: themeColors.primary }}
          >
            {leaderboardVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {leaderboardVisible ? t.gamification.leaderboard.hideRankings : t.gamification.leaderboard.showRankings}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}
          >
            <Settings className="h-4 w-4" />
            {t.gamification.leaderboard.privacySettings}
          </Button>
        </div>
      </div>

      {leaderboardVisible && (
        <div className="space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div
                className="animate-spin rounded-full h-8 w-8 border-b-2"
                style={{ borderColor: themeColors.primary }}
              ></div>
              <span className="ml-2" style={{ color: themeColors.secondary }}>
                {t.gamification.loading.team}
              </span>
            </div>
          ) : error ? (
            <div className="border rounded-lg p-4" style={{ backgroundColor: '#FEE2E2', borderColor: '#FCA5A5' }}>
              <h3 className="text-lg font-medium mb-2" style={{ color: '#991B1B' }}>
                {t.gamification.leaderboard.errorLoading}
              </h3>
              <p style={{ color: '#B91C1C' }}>{error}</p>
            </div>
          ) : teamMembers.length === 0 ? (
            <div className="border rounded-lg p-4" style={{ backgroundColor: '#FEF3C7', borderColor: '#FCD34D' }}>
              <h3 className="text-lg font-medium mb-2" style={{ color: '#92400E' }}>
                {t.gamification.leaderboard.noMembers}
              </h3>
              <p style={{ color: '#B45309' }}>{t.gamification.leaderboard.noMembersDesc}</p>
            </div>
          ) : (
            teamMembers.map((member) => (
              <Card
                key={member.id}
                className={`shadow-lg border-0 hover:shadow-xl transition-shadow`}
                style={{
                  backgroundColor: themeColors.background,
                  ...(member.name === 'You' && {
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    borderColor: themeColors.primary
                  })
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12">
                      {member.rank === 1 && <Crown className="h-8 w-8" style={{ color: themeColors.accent }} />}
                      {member.rank === 2 && <Medal className="h-8 w-8 text-gray-400" />}
                      {member.rank === 3 && <Medal className="h-8 w-8 text-amber-600" />}
                      {member.rank > 3 && (
                        <div className="text-2xl font-bold" style={{ color: themeColors.secondary }}>
                          #{member.rank}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 flex-1">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg" style={{ color: themeColors.primary }}>
                          {member.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className="gap-1"
                            style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}
                          >
                            <Flame className="h-3 w-3" />
                            {member.streak} {t.gamification.leaderboard.dayStreak}
                          </Badge>
                          {getTrendIcon(member.trend)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-bold" style={{ color: themeColors.primary }}>
                        {member.score}
                      </div>
                      <div className="text-sm" style={{ color: themeColors.secondary }}>
                        {member.weeklyHours}h {t.gamification.leaderboard.thisWeek}
                      </div>
                    </div>

                    <div className="flex gap-1">
                      {member.badges.slice(0, 3).map((badge, i) => (
                        <div
                          key={i}
                          className="h-8 w-8 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: themeColors.accent + '20' }}
                        >
                          <Star className="h-4 w-4" style={{ color: themeColors.accent }} />
                        </div>
                      ))}
                      {member.badges.length > 3 && (
                        <div
                          className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium"
                          style={{ backgroundColor: themeColors.secondary + '20', color: themeColors.secondary }}
                        >
                          +{member.badges.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {!leaderboardVisible && (
        <Card className="shadow-lg border-0" style={{ backgroundColor: themeColors.background }}>
          <CardContent className="p-12 text-center">
            <EyeOff className="h-12 w-12 mx-auto mb-4" style={{ color: themeColors.secondary }} />
            <h3 className="text-lg font-semibold mb-2" style={{ color: themeColors.primary }}>
              {t.gamification.leaderboard.hidden}
            </h3>
            <p style={{ color: themeColors.secondary }}>
              {t.gamification.leaderboard.hiddenDesc}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default TeamLeaderboard 