"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart3, Award, Target, Flame, Trophy, Coffee, Users, Shield, Zap } from 'lucide-react'

import { useTeamData } from './hooks/useTeamData'
import GamificationHeader from './components/GamificationHeader'
import LevelProgress from './components/LevelProgress'
import QuickStats from './components/QuickStats'
import RecentAchievements from './components/RecentAchievements'
import AchievementGallery from './components/AchievementGallery'
import ActiveChallenges from './components/ActiveChallenges'
import StreakTracking from './components/StreakTracking'
import TeamLeaderboard from './components/TeamLeaderboard'

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  category: 'productivity' | 'consistency' | 'collaboration' | 'milestone'
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  progress: number
  maxProgress: number
  unlocked: boolean
  unlockedDate?: string
  points: number
}

interface Challenge {
  id: string
  title: string
  description: string
  type: 'daily' | 'weekly' | 'monthly'
  progress: number
  target: number
  reward: string
  difficulty: 'easy' | 'medium' | 'hard'
  expiresIn: string
  participants: number
}

const GamificationPage = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [leaderboardVisible, setLeaderboardVisible] = useState(true)
  
  const { teamMembers, loading: teamLoading, error: teamError } = useTeamData()

  const userStats = {
    totalPoints: 2847,
    level: 12,
    nextLevelPoints: 3000,
    currentStreak: 15,
    longestStreak: 28,
    totalAchievements: 23,
    weeklyScore: 340,
    rank: 3,
    productivity: 87
  }

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'Early Bird',
      description: 'Start work before 8 AM for 7 consecutive days',
      icon: <Coffee className="h-6 w-6" />,
      category: 'consistency',
      rarity: 'common',
      progress: 7,
      maxProgress: 7,
      unlocked: true,
      unlockedDate: '2024-01-15',
      points: 100
    },
    {
      id: '2',
      title: 'Focus Master',
      description: 'Complete 25 Pomodoro sessions in a week',
      icon: <Target className="h-6 w-6" />,
      category: 'productivity',
      rarity: 'rare',
      progress: 25,
      maxProgress: 25,
      unlocked: true,
      unlockedDate: '2024-01-20',
      points: 250
    },
    {
      id: '3',
      title: 'Team Player',
      description: 'Collaborate on 10 different projects',
      icon: <Users className="h-6 w-6" />,
      category: 'collaboration',
      rarity: 'epic',
      progress: 8,
      maxProgress: 10,
      unlocked: false,
      points: 500
    },
    {
      id: '4',
      title: 'Milestone Crusher',
      description: 'Complete 100 project milestones',
      icon: <Trophy className="h-6 w-6" />,
      category: 'milestone',
      rarity: 'legendary',
      progress: 87,
      maxProgress: 100,
      unlocked: false,
      points: 1000
    },
    {
      id: '5',
      title: 'Night Owl',
      description: 'Work past 10 PM for 5 consecutive days',
      icon: <Shield className="h-6 w-6" />,
      category: 'consistency',
      rarity: 'common',
      progress: 3,
      maxProgress: 5,
      unlocked: false,
      points: 75
    },
    {
      id: '6',
      title: 'Speed Demon',
      description: 'Complete tasks 20% faster than estimated',
      icon: <Zap className="h-6 w-6" />,
      category: 'productivity',
      rarity: 'rare',
      progress: 12,
      maxProgress: 20,
      unlocked: false,
      points: 300
    }
  ]

  const challenges: Challenge[] = [
    {
      id: '1',
      title: 'Deep Focus Week',
      description: 'Complete 40 hours of focused work this week',
      type: 'weekly',
      progress: 28,
      target: 40,
      reward: '500 XP + Focus Master Badge',
      difficulty: 'medium',
      expiresIn: '3 days',
      participants: 24
    },
    {
      id: '2',
      title: 'Meeting Minimizer',
      description: 'Keep meetings under 30 minutes today',
      type: 'daily',
      progress: 3,
      target: 5,
      reward: '100 XP + Efficiency Badge',
      difficulty: 'easy',
      expiresIn: '8 hours',
      participants: 12
    },
    {
      id: '3',
      title: 'Project Marathon',
      description: 'Complete 5 different projects this month',
      type: 'monthly',
      progress: 2,
      target: 5,
      reward: '1000 XP + Marathon Runner Badge',
      difficulty: 'hard',
      expiresIn: '18 days',
      participants: 8
    }
  ]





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