"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart3, Award, Target, Flame, Trophy } from 'lucide-react'

import { useTeamData } from './hooks/useTeamData'
import { achievements } from './data/mockAchievements'
import { challenges } from './data/mockChallenges'
import { userStats } from './data/mockUserStats'
import GamificationHeader from './components/GamificationHeader'
import LevelProgress from './components/LevelProgress'
import QuickStats from './components/QuickStats'
import RecentAchievements from './components/RecentAchievements'
import AchievementGallery from './components/AchievementGallery'
import ActiveChallenges from './components/ActiveChallenges'
import StreakTracking from './components/StreakTracking'
import TeamLeaderboard from './components/TeamLeaderboard'

const GamificationPage = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [leaderboardVisible, setLeaderboardVisible] = useState(true)
  
  const { teamMembers, loading: teamLoading, error: teamError } = useTeamData()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <GamificationHeader userStats={userStats} />

      <div className="max-w-7xl mx-auto px-6 py-8">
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
            <LevelProgress 
              level={userStats.level}
              totalPoints={userStats.totalPoints}
              nextLevelPoints={userStats.nextLevelPoints}
            />
            
            <QuickStats 
              currentStreak={userStats.currentStreak}
              totalAchievements={userStats.totalAchievements}
              weeklyScore={userStats.weeklyScore}
              productivity={userStats.productivity}
            />
            
            <RecentAchievements achievements={achievements} />
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <AchievementGallery achievements={achievements} />
          </TabsContent>

          <TabsContent value="challenges" className="space-y-6">
            <ActiveChallenges challenges={challenges} />
          </TabsContent>

          <TabsContent value="streaks" className="space-y-6">
            <StreakTracking 
              currentStreak={userStats.currentStreak}
              longestStreak={userStats.longestStreak}
            />
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <TeamLeaderboard 
              teamMembers={teamMembers}
              loading={teamLoading}
              error={teamError}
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