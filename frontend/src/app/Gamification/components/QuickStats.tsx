import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Flame, Award, TrendingUp, Zap } from 'lucide-react'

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
  const stats = [
    {
      icon: <Flame className="h-6 w-6 text-orange-600" />,
      value: currentStreak,
      label: 'Current Streak',
      bgColor: 'bg-orange-100'
    },
    {
      icon: <Award className="h-6 w-6 text-blue-600" />,
      value: totalAchievements,
      label: 'Achievements',
      bgColor: 'bg-blue-100'
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-green-600" />,
      value: weeklyScore,
      label: 'Weekly Score',
      bgColor: 'bg-green-100'
    },
    {
      icon: <Zap className="h-6 w-6 text-purple-600" />,
      value: `${productivity}%`,
      label: 'Productivity',
      bgColor: 'bg-purple-100'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className={`h-12 w-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default QuickStats 