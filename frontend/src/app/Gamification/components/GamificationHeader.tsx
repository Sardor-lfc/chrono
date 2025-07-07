import React from 'react'
import { Trophy } from 'lucide-react'

interface UserStats {
  totalPoints: number
  rank: number
  currentStreak: number
}

interface GamificationHeaderProps {
  userStats: UserStats
}

const GamificationHeader: React.FC<GamificationHeaderProps> = ({ userStats }) => {
  return (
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
  )
}

export default GamificationHeader 