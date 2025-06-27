"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Trophy, 
  Target, 
  Flame, 
  Star, 
  Award, 
  Zap, 
  TrendingUp, 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle, 
  Medal,
  Crown,
  Sparkles,
  Timer,
  BarChart3,
  Gift,
  Rocket,
  Shield,
  Diamond,
  Heart,
  Coffee,
  BookOpen,
  Lightbulb,
  ChevronRight,
  Plus,
  Settings,
  Eye,
  EyeOff
} from 'lucide-react'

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

const GamificationPage = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [leaderboardVisible, setLeaderboardVisible] = useState(true)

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

  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      avatar: '/api/placeholder/40/40',
      score: 3240,
      rank: 1,
      badges: ['focus-master', 'early-bird', 'team-player'],
      streak: 22,
      weeklyHours: 42,
      trend: 'up'
    },
    {
      id: '2',
      name: 'Marcus Rodriguez',
      avatar: '/api/placeholder/40/40',
      score: 2980,
      rank: 2,
      badges: ['speed-demon', 'milestone-crusher'],
      streak: 18,
      weeklyHours: 38,
      trend: 'up'
    },
    {
      id: '3',
      name: 'You',
      avatar: '/api/placeholder/40/40',
      score: 2847,
      rank: 3,
      badges: ['early-bird', 'focus-master'],
      streak: 15,
      weeklyHours: 35,
      trend: 'stable'
    },
    {
      id: '4',
      name: 'Emily Watson',
      avatar: '/api/placeholder/40/40',
      score: 2650,
      rank: 4,
      badges: ['team-player', 'consistent-performer'],
      streak: 12,
      weeklyHours: 40,
      trend: 'down'
    },
    {
      id: '5',
      name: 'David Kim',
      avatar: '/api/placeholder/40/40',
      score: 2420,
      rank: 5,
      badges: ['night-owl', 'problem-solver'],
      streak: 8,
      weeklyHours: 32,
      trend: 'up'
    }
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50 text-gray-700'
      case 'rare': return 'border-blue-300 bg-blue-50 text-blue-700'
      case 'epic': return 'border-purple-300 bg-purple-50 text-purple-700'
      case 'legendary': return 'border-yellow-300 bg-yellow-50 text-yellow-700'
      default: return 'border-gray-300 bg-gray-50 text-gray-700'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-50 border-green-200'
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'hard': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down': return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
      default: return <div className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Gamification Hub</h1>
                <p className="text-sm text-gray-600">Level up your productivity game</p>
              </div>
            </div>
            
            {/* User Stats Summary */}
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{userStats.totalPoints}</div>
                <div className="text-xs text-gray-500">Total XP</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">#{userStats.rank}</div>
                <div className="text-xs text-gray-500">Team Rank</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">{userStats.currentStreak}</div>
                <div className="text-xs text-gray-500">Day Streak</div>
              </div>
            </div>
          </div>
        </div>
      </div>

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

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Level Progress */}
            <Card className="shadow-lg border-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Level {userStats.level}</CardTitle>
                    <CardDescription className="text-purple-100">
                      {userStats.nextLevelPoints - userStats.totalPoints} XP to next level
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">{userStats.totalPoints}</div>
                    <div className="text-sm text-purple-100">Total XP</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress to Level {userStats.level + 1}</span>
                    <span>{Math.round((userStats.totalPoints / userStats.nextLevelPoints) * 100)}%</span>
                  </div>
                  <Progress 
                    value={(userStats.totalPoints / userStats.nextLevelPoints) * 100} 
                    className="h-3 bg-white/20"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Flame className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{userStats.currentStreak}</div>
                      <div className="text-sm text-gray-600">Current Streak</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Award className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{userStats.totalAchievements}</div>
                      <div className="text-sm text-gray-600">Achievements</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{userStats.weeklyScore}</div>
                      <div className="text-sm text-gray-600">Weekly Score</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Zap className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{userStats.productivity}%</div>
                      <div className="text-sm text-gray-600">Productivity</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Achievements */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {achievements.filter(a => a.unlocked).slice(0, 3).map((achievement) => (
                    <div key={achievement.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${getRarityColor(achievement.rarity)}`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-green-100 text-green-700 border-green-200">
                          +{achievement.points} XP
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">{achievement.unlockedDate}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Achievement Gallery</h2>
              <div className="flex gap-2">
                <Badge variant="outline">{achievements.filter(a => a.unlocked).length} Unlocked</Badge>
                <Badge variant="outline">{achievements.filter(a => !a.unlocked).length} In Progress</Badge>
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
                        {achievement.unlocked ? achievement.icon : <div className="opacity-50">{achievement.icon}</div>}
                      </div>
                      <div className="text-right">
                        <Badge className={`${getRarityColor(achievement.rarity)} border`}>
                          {achievement.rarity}
                        </Badge>
                        {achievement.unlocked && (
                          <div className="text-sm font-bold text-green-600 mt-1">
                            +{achievement.points} XP
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{achievement.title}</h3>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>

                    {!achievement.unlocked && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{achievement.progress}/{achievement.maxProgress}</span>
                        </div>
                        <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                      </div>
                    )}

                    {achievement.unlocked && achievement.unlockedDate && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Unlocked on {achievement.unlockedDate}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Active Challenges</h2>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Join Challenge
              </Button>
            </div>

            <div className="space-y-4">
              {challenges.map((challenge) => (
                <Card key={challenge.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{challenge.title}</CardTitle>
                        <CardDescription>{challenge.description}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getDifficultyColor(challenge.difficulty)} border`}>
                          {challenge.difficulty}
                        </Badge>
                        <Badge variant="outline" className="gap-1">
                          <Users className="h-3 w-3" />
                          {challenge.participants}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{challenge.progress}/{challenge.target}</span>
                      </div>
                      <Progress value={(challenge.progress / challenge.target) * 100} className="h-3" />
                    </div>

                    {/* Challenge Details */}
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Type</p>
                        <p className="font-semibold capitalize">{challenge.type}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Expires In</p>
                        <p className="font-semibold">{challenge.expiresIn}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Reward</p>
                        <p className="font-semibold text-green-600">{challenge.reward}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1">Continue Challenge</Button>
                      <Button variant="outline">View Details</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Streaks Tab */}
          <TabsContent value="streaks" className="space-y-6">
            <h2 className="text-2xl font-bold">Streak Tracking</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Current Streak */}
              <Card className="shadow-lg border-0 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Flame className="h-6 w-6" />
                    Current Streak
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-6xl font-bold mb-2">{userStats.currentStreak}</div>
                    <div className="text-xl">Days</div>
                    <p className="text-orange-100 mt-4">
                      Keep it up! You're on fire 🔥
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Longest Streak */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-6 w-6 text-yellow-500" />
                    Personal Best
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-6xl font-bold text-gray-900 mb-2">{userStats.longestStreak}</div>
                    <div className="text-xl text-gray-600">Days</div>
                    <p className="text-gray-600 mt-4">
                      Your longest streak record
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Streak Calendar */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>Streak Calendar</CardTitle>
                <CardDescription>Your productivity journey over the past 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 30 }, (_, i) => (
                    <div
                      key={i}
                      className={`h-8 w-8 rounded-lg flex items-center justify-center text-sm font-medium ${
                        i < 15 ? 'bg-green-100 text-green-700' : 
                        i < 25 ? 'bg-orange-100 text-orange-700' : 
                        'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {30 - i}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 bg-green-100 rounded"></div>
                    <span>Active Day</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 bg-orange-100 rounded"></div>
                    <span>Partial Day</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 bg-gray-100 rounded"></div>
                    <span>Rest Day</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Team Leaderboard</h2>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLeaderboardVisible(!leaderboardVisible)}
                  className="gap-2"
                >
                  {leaderboardVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  {leaderboardVisible ? 'Hide' : 'Show'} Rankings
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Privacy Settings
                </Button>
              </div>
            </div>

            {leaderboardVisible && (
              <div className="space-y-4">
                {teamMembers.map((member, index) => (
                  <Card key={member.id} className={`shadow-lg border-0 hover:shadow-xl transition-shadow ${
                    member.name === 'You' ? 'ring-2 ring-purple-500 bg-purple-50' : ''
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        {/* Rank */}
                        <div className="flex items-center justify-center w-12 h-12">
                          {member.rank === 1 && <Crown className="h-8 w-8 text-yellow-500" />}
                          {member.rank === 2 && <Medal className="h-8 w-8 text-gray-400" />}
                          {member.rank === 3 && <Medal className="h-8 w-8 text-amber-600" />}
                          {member.rank > 3 && (
                            <div className="text-2xl font-bold text-gray-400">#{member.rank}</div>
                          )}
                        </div>

                        {/* Avatar & Name */}
                        <div className="flex items-center gap-3 flex-1">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold text-lg">{member.name}</h3>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="gap-1">
                                <Flame className="h-3 w-3" />
                                {member.streak} day streak
                              </Badge>
                              {getTrendIcon(member.trend)}
                            </div>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="text-right">
                          <div className="text-2xl font-bold text-purple-600">{member.score}</div>
                          <div className="text-sm text-gray-600">{member.weeklyHours}h this week</div>
                        </div>

                        {/* Badges */}
                        <div className="flex gap-1">
                          {member.badges.slice(0, 3).map((badge, i) => (
                            <div key={i} className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                              <Star className="h-4 w-4 text-yellow-600" />
                            </div>
                          ))}
                          {member.badges.length > 3 && (
                            <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium">
                              +{member.badges.length - 3}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!leaderboardVisible && (
              <Card className="shadow-lg border-0">
                <CardContent className="p-12 text-center">
                  <EyeOff className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Leaderboard Hidden</h3>
                  <p className="text-gray-600">Rankings are hidden for privacy. Click "Show Rankings" to view.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default GamificationPage 