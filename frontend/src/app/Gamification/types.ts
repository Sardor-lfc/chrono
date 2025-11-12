export interface Achievement {
  id: string
  code: string
  title: string
  description: string
  category: 'productivity' | 'consistency' | 'collaboration' | 'milestone'
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  iconKey: string
  currentProgress: number
  targetValue: number
  unlocked: boolean
  unlockedAt?: string
  pointsReward: number
  repeatable: boolean
}

export interface Challenge {
  id: string
  code: string
  title: string
  description: string
  type: 'daily' | 'weekly' | 'monthly'
  difficulty: 'easy' | 'medium' | 'hard'
  currentProgress: number
  targetValue: number
  completed: boolean
  completedAt?: string
  rewardPoints: number
  startDate: string
  endDate: string
  active: boolean
  participants: number
  iconKey?: string
} 

export interface UserStats {
  totalPoints: number
  level: number
  nextLevelPoints: number
  currentStreak: number
  longestStreak: number
  totalAchievements: number
  weeklyScore: number
  rank: number
  productivity: number
}

export interface LeaderboardEntry {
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