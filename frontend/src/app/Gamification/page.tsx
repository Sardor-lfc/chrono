"use client"

import React, { useMemo, useState } from 'react'
import { useSession } from 'next-auth/react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart3, Award, Target, Flame, Trophy, Loader2 } from 'lucide-react'
import GamificationHeader from './components/GamificationHeader'
import LevelProgress from './components/LevelProgress'
import QuickStats from './components/QuickStats'
import RecentAchievements from './components/RecentAchievements'
import AchievementGallery from './components/AchievementGallery'
import ActiveChallenges from './components/ActiveChallenges'
import StreakTracking from './components/StreakTracking'
import TeamLeaderboard from './components/TeamLeaderboard'
import { useGamificationData } from './hooks/useGamificationData'
import { useLeaderboardStream } from './hooks/useLeaderboardStream'
import type { UserStats } from './types'
import { useTheme } from '@/contexts/ThemeContext'
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { PageLayout } from '@/components/layout'
import { Skeleton, SkeletonGrid } from '@/components/ui/skeleton'

const DEFAULT_STATS: UserStats = {
  totalPoints: 0,
  level: 1,
  nextLevelPoints: 500,
  currentStreak: 0,
  longestStreak: 0,
  totalAchievements: 0,
  weeklyScore: 0,
  rank: 0,
  productivity: 0,
}

const DEFAULT_EMAIL = process.env.NEXT_PUBLIC_GAMIFICATION_DEFAULT_EMAIL || ''

const GamificationContent = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [leaderboardVisible, setLeaderboardVisible] = useState(true)
  const { data: session, status } = useSession()
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const resolvedEmail = useMemo(() => {
    if (session?.user?.email) return session.user.email
    if (DEFAULT_EMAIL) return DEFAULT_EMAIL
    return ''
  }, [session?.user?.email])

  const {
    stats, statsError, statsLoading,
    achievements, achievementsError, achievementsLoading,
    challenges, challengesError, challengesLoading,
  } = useGamificationData(resolvedEmail)

  const {
    leaderboard,
    loading: leaderboardLoading,
    error: leaderboardError,
  } = useLeaderboardStream()

  const dataLoading = statsLoading || achievementsLoading || challengesLoading
  const aggregatedError =
    statsError?.message || achievementsError?.message || challengesError?.message || null

  const effectiveStats = stats ?? DEFAULT_STATS
  const achievementsList = achievements ?? []
  const challengesList = challenges ?? []
  const leaderboardErrorMessage = leaderboardError?.message || null
  const emailMissing = !resolvedEmail
  const sessionLoading = status === 'loading'

  const LoadingBar = ({ text }: { text: string }) => (
    <div
      className="flex items-center gap-2 rounded-lg border px-4 py-3 text-sm"
      style={{
        borderColor: themeColors.border,
        backgroundColor: themeColors.cardBg,
        color: themeColors.secondary
      }}
    >
      <Loader2 className="h-4 w-4 animate-spin" style={{ color: themeColors.primary }} />
      <span>{text}</span>
    </div>
  )

  return (
    <PageLayout>
      <GamificationHeader userStats={effectiveStats} />

      <div className="space-y-5">
        {sessionLoading && <LoadingBar text={t.gamification.loading.session} />}

        {emailMissing && !sessionLoading && (
          <div
            className="rounded-lg border px-4 py-3 text-sm"
            style={{
              borderColor: themeColors.accent + '40',
              backgroundColor: themeColors.accent + '08',
              color: themeColors.accent
            }}
          >
            {t.gamification.messages.emailRequired}
          </div>
        )}

        {aggregatedError && (
          <div
            className="rounded-lg border px-4 py-3 text-sm"
            style={{
              borderColor: '#DC262640',
              backgroundColor: '#DC262608',
              color: '#DC2626'
            }}
          >
            {aggregatedError}
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <TabsList
              className="inline-flex w-auto min-w-full sm:min-w-0 sm:w-auto h-10"
              style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
            >
              <TabsTrigger value="overview" className="gap-1.5 text-xs sm:text-sm px-3 sm:px-4 whitespace-nowrap">
                <BarChart3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.gamification.tabs.overview}</span>
                <span className="sm:hidden">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="achievements" className="gap-1.5 text-xs sm:text-sm px-3 sm:px-4 whitespace-nowrap">
                <Award className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.gamification.tabs.achievements}</span>
                <span className="sm:hidden">Awards</span>
              </TabsTrigger>
              <TabsTrigger value="challenges" className="gap-1.5 text-xs sm:text-sm px-3 sm:px-4 whitespace-nowrap">
                <Target className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.gamification.tabs.challenges}</span>
                <span className="sm:hidden">Challenges</span>
              </TabsTrigger>
              <TabsTrigger value="streaks" className="gap-1.5 text-xs sm:text-sm px-3 sm:px-4 whitespace-nowrap">
                <Flame className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.gamification.tabs.streaks}</span>
                <span className="sm:hidden">Streaks</span>
              </TabsTrigger>
              <TabsTrigger value="leaderboard" className="gap-1.5 text-xs sm:text-sm px-3 sm:px-4 whitespace-nowrap">
                <Trophy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.gamification.tabs.leaderboard}</span>
                <span className="sm:hidden">Board</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-5">
            {dataLoading && !stats ? (
              <div className="space-y-5">
                <Skeleton className="h-28 w-full" />
                <SkeletonGrid count={4} columns={4} lines={1} />
              </div>
            ) : stats ? (
              <>
                <LevelProgress
                  level={stats.level}
                  totalPoints={stats.totalPoints}
                  nextLevelPoints={stats.nextLevelPoints}
                />
                <QuickStats
                  currentStreak={stats.currentStreak}
                  totalAchievements={stats.totalAchievements}
                  weeklyScore={stats.weeklyScore}
                  productivity={stats.productivity}
                />
              </>
            ) : null}
            <RecentAchievements achievements={achievementsList} />
          </TabsContent>

          <TabsContent value="achievements" className="space-y-5">
            {dataLoading && achievementsList.length === 0 ? (
              <SkeletonGrid count={6} columns={3} />
            ) : (
              <AchievementGallery achievements={achievementsList} />
            )}
          </TabsContent>

          <TabsContent value="challenges" className="space-y-5">
            {dataLoading && challengesList.length === 0 ? (
              <SkeletonGrid count={4} columns={2} />
            ) : (
              <ActiveChallenges challenges={challengesList} />
            )}
          </TabsContent>

          <TabsContent value="streaks" className="space-y-5">
            {stats ? (
              <StreakTracking
                currentStreak={stats.currentStreak}
                longestStreak={stats.longestStreak}
              />
            ) : (
              <div
                className="rounded-lg border px-4 py-3 text-sm"
                style={{
                  borderColor: themeColors.border,
                  backgroundColor: themeColors.cardBg,
                  color: themeColors.secondary
                }}
              >
                {t.gamification.messages.streakUnavailable}
              </div>
            )}
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-5">
            <TeamLeaderboard
              teamMembers={leaderboard}
              loading={leaderboardLoading}
              error={leaderboardErrorMessage}
              leaderboardVisible={leaderboardVisible}
              onToggleVisibility={() => setLeaderboardVisible(!leaderboardVisible)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  )
}

const GamificationPage = () => {
  const { data: session } = useSession()

  return (
    <TranslationProvider userEmail={session?.user?.email || undefined}>
      <GamificationContent />
    </TranslationProvider>
  )
}

export default GamificationPage
