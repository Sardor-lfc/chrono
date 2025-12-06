import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Flame, Award, TrendingUp, Zap } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

interface QuickStatsProps {
  currentStreak: number
  totalAchievements: number
  weeklyScore: number
  productivity: number
}

const QuickStats: React.FC<QuickStatsProps> = ({
  currentStreak,
  totalAchievements,
  weeklyScore,
  productivity
}) => {
  const { themeColors } = useTheme()

  const stats = [
    {
      icon: <Flame className="h-6 w-6" style={{ color: themeColors.accent }} />,
      value: currentStreak,
      label: 'Current Streak',
      bgColor: themeColors.accent + '20'
    },
    {
      icon: <Award className="h-6 w-6" style={{ color: themeColors.primary }} />,
      value: totalAchievements,
      label: 'Achievements',
      bgColor: themeColors.primary + '20'
    },
    {
      icon: <TrendingUp className="h-6 w-6" style={{ color: themeColors.accent }} />,
      value: weeklyScore,
      label: 'Weekly Score',
      bgColor: themeColors.accent + '20'
    },
    {
      icon: <Zap className="h-6 w-6" style={{ color: themeColors.primary }} />,
      value: `${productivity}%`,
      label: 'Productivity',
      bgColor: themeColors.primary + '20'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="shadow-lg border-0 hover:shadow-xl transition-shadow"
          style={{ backgroundColor: themeColors.background }}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div
                className="h-12 w-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: stat.bgColor }}
              >
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ color: themeColors.primary }}>
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: themeColors.secondary }}>
                  {stat.label}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default QuickStats 