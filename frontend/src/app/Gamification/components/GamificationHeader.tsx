import React from 'react'
import { Trophy } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

interface UserStats {
  totalPoints: number
  rank: number
  currentStreak: number
}

interface GamificationHeaderProps {
  userStats: UserStats
}

const GamificationHeader: React.FC<GamificationHeaderProps> = ({ userStats }) => {
  const { themeColors } = useTheme()

  return (
    <div
      className="backdrop-blur-sm border-b shadow-sm"
      style={{ backgroundColor: themeColors.background + 'CC', borderColor: themeColors.secondary + '30' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="h-12 w-12 rounded-xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.accent})`
              }}
            >
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
                Gamification Hub
              </h1>
              <p className="text-sm" style={{ color: themeColors.secondary }}>
                Level up your productivity game
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: themeColors.primary }}>
                {userStats.totalPoints}
              </div>
              <div className="text-xs" style={{ color: themeColors.secondary }}>Total XP</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: themeColors.accent }}>
                #{userStats.rank}
              </div>
              <div className="text-xs" style={{ color: themeColors.secondary }}>Team Rank</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: themeColors.primary }}>
                {userStats.currentStreak}
              </div>
              <div className="text-xs" style={{ color: themeColors.secondary }}>Day Streak</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GamificationHeader 