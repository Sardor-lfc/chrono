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

const GamificationPage = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [leaderboardVisible, setLeaderboardVisible] = useState(true)
  const { data: session, status } = useSession()

  const resolvedEmail = useMemo(() => {
    if (session?.user?.email) {
      return session.user.email
    }
    if (DEFAULT_EMAIL) {
      return DEFAULT_EMAIL
    }
    return ''
  }, [session?.user?.email])

  const {
    stats,
    statsError,
    statsLoading,
    achievements,
    achievementsError,
    achievementsLoading,
    challenges,
    challengesError,
    challengesLoading,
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <GamificationHeader userStats={effectiveStats} />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {sessionLoading && (
          <div className="flex items-center gap-2 rounded-lg border border-purple-100 bg-white p-4 text-sm text-purple-600 shadow">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading session details…</span>
          </div>
        )}

        {emailMissing && !sessionLoading && (
          <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-6 text-center text-sm text-yellow-700 shadow">
            Provide a valid account email or set NEXT_PUBLIC_GAMIFICATION_DEFAULT_EMAIL to view gamification data.
          </div>
        )}

        {aggregatedError && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 shadow">
            {aggregatedError}
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-[600px]">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="achievements" className="gap-2">
              <Award className="h-4 w-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="challenges" className="gap-2">
              <Target className="h-4 w-4" />
              Challenges
            </TabsTrigger>
            <TabsTrigger value="streaks" className="gap-2">
              <Flame className="h-4 w-4" />
              Streaks
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="gap-2">
              <Trophy className="h-4 w-4" />
              Leaderboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {dataLoading && !stats && (
              <div className="flex items-center gap-2 rounded-lg border border-purple-100 bg-white p-4 text-sm text-purple-600 shadow">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Loading your overview…</span>
              </div>
            )}

            {stats && (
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
            )}

            <RecentAchievements achievements={achievementsList} />
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            {dataLoading && achievementsList.length === 0 ? (
              <div className="flex items-center gap-2 rounded-lg border border-purple-100 bg-white p-4 text-sm text-purple-600 shadow">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Fetching achievements…</span>
              </div>
            ) : (
              <AchievementGallery achievements={achievementsList} />
            )}
          </TabsContent>

          <TabsContent value="challenges" className="space-y-6">
            {dataLoading && challengesList.length === 0 ? (
              <div className="flex items-center gap-2 rounded-lg border border-purple-100 bg-white p-4 text-sm text-purple-600 shadow">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Loading challenges…</span>
              </div>
            ) : (
              <ActiveChallenges challenges={challengesList} />
            )}
          </TabsContent>

          <TabsContent value="streaks" className="space-y-6">
            {stats ? (
              <StreakTracking
                currentStreak={stats.currentStreak}
                longestStreak={stats.longestStreak}
              />
            ) : (
              <div className="rounded-lg border border-gray-200 bg-white p-6 text-sm text-gray-600 shadow">
                Streak information is unavailable until recent activity is logged.
              </div>
            )}
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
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
    </div>
  )
}

export default GamificationPage
