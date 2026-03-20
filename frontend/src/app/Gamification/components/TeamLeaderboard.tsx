import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Crown, Medal, Star, Flame, TrendingUp, TrendingDown, Settings, Eye, EyeOff, Loader2 } from 'lucide-react'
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
  teamMembers, loading, error, leaderboardVisible, onToggleVisibility
}) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const getRankDisplay = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5" style={{ color: '#D97706' }} />
    if (rank === 2) return <Medal className="h-5 w-5" style={{ color: '#9CA3AF' }} />
    if (rank === 3) return <Medal className="h-5 w-5" style={{ color: '#B45309' }} />
    return <span className="text-sm font-semibold" style={{ color: themeColors.secondary }}>#{rank}</span>
  }

  const getTrend = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="h-3.5 w-3.5" style={{ color: '#059669' }} />
    if (trend === 'down') return <TrendingDown className="h-3.5 w-3.5" style={{ color: '#DC2626' }} />
    return null
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg font-semibold" style={{ color: themeColors.primary }}>
          {t.gamification.leaderboard.title}
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleVisibility}
            className="gap-1.5 h-8 text-xs"
            style={{ borderColor: themeColors.border, color: themeColors.primary }}
          >
            {leaderboardVisible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {leaderboardVisible ? t.gamification.leaderboard.hideRankings : t.gamification.leaderboard.showRankings}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 h-8 text-xs"
            style={{ borderColor: themeColors.border, color: themeColors.secondary }}
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.gamification.leaderboard.privacySettings}</span>
          </Button>
        </div>
      </div>

      {!leaderboardVisible ? (
        <div
          className="rounded-lg border py-12 text-center"
          style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
        >
          <EyeOff className="h-8 w-8 mx-auto mb-3" style={{ color: themeColors.secondary }} />
          <h3 className="text-sm font-semibold mb-1" style={{ color: themeColors.primary }}>
            {t.gamification.leaderboard.hidden}
          </h3>
          <p className="text-xs" style={{ color: themeColors.secondary }}>
            {t.gamification.leaderboard.hiddenDesc}
          </p>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center py-10 gap-2" style={{ color: themeColors.secondary }}>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="text-sm">{t.gamification.loading.team}</span>
        </div>
      ) : error ? (
        <div
          className="rounded-lg border px-4 py-3 text-sm"
          style={{ backgroundColor: '#DC262608', borderColor: '#DC262630', color: '#DC2626' }}
        >
          {error}
        </div>
      ) : teamMembers.length === 0 ? (
        <div
          className="rounded-lg border px-4 py-6 text-center text-sm"
          style={{ backgroundColor: themeColors.accent + '08', borderColor: themeColors.accent + '30', color: themeColors.accent }}
        >
          {t.gamification.leaderboard.noMembersDesc}
        </div>
      ) : (
        <div
          className="rounded-lg border overflow-hidden"
          style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
        >
          <div className="divide-y" style={{ borderColor: themeColors.border }}>
            {teamMembers.map((m) => {
              const isYou = m.name === 'You'
              return (
                <div
                  key={m.id}
                  className="flex items-center gap-3 px-4 py-3 sm:px-5"
                  style={isYou ? { backgroundColor: themeColors.primary + '06' } : {}}
                >
                  <div className="w-8 flex items-center justify-center shrink-0">
                    {getRankDisplay(m.rank)}
                  </div>

                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarImage src={m.avatar} alt={m.name} />
                    <AvatarFallback className="text-xs">
                      {m.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm truncate" style={{ color: themeColors.primary }}>
                        {m.name}
                      </span>
                      {isYou && (
                        <Badge
                          className="text-[10px] px-1.5 py-0 h-4 border"
                          style={{ backgroundColor: themeColors.primary + '10', color: themeColors.primary, borderColor: themeColors.primary + '30' }}
                        >
                          You
                        </Badge>
                      )}
                      {getTrend(m.trend)}
                    </div>
                    <div className="flex items-center gap-3 text-xs" style={{ color: themeColors.secondary }}>
                      <span className="flex items-center gap-1">
                        <Flame className="h-3 w-3" /> {m.streak}d
                      </span>
                      <span>{m.weeklyHours}h {t.gamification.leaderboard.thisWeek}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="hidden sm:flex gap-0.5">
                      {m.badges.slice(0, 3).map((_, i) => (
                        <div
                          key={i}
                          className="h-6 w-6 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: themeColors.accent + '15' }}
                        >
                          <Star className="h-3 w-3" style={{ color: themeColors.accent }} />
                        </div>
                      ))}
                      {m.badges.length > 3 && (
                        <div
                          className="h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-medium"
                          style={{ backgroundColor: themeColors.border, color: themeColors.secondary }}
                        >
                          +{m.badges.length - 3}
                        </div>
                      )}
                    </div>
                    <div className="text-right ml-1">
                      <div className="text-sm font-semibold" style={{ color: themeColors.primary }}>
                        {m.score.toLocaleString()}
                      </div>
                      <div className="text-[11px]" style={{ color: themeColors.secondary }}>pts</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default TeamLeaderboard
