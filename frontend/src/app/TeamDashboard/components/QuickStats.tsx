"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, Activity, Zap } from 'lucide-react'
import { TeamMember, TeamProject } from '../types'
import { calculateTotalHours } from '../utils'
import { useTheme } from '@/contexts/ThemeContext'
import { getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface QuickStatsProps {
  teamMembers: TeamMember[]
  activeProjects: TeamProject[]
}

const QuickStats: React.FC<QuickStatsProps> = ({ teamMembers, activeProjects }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const stats = [
    {
      title: t.teamDashboard.stats.totalHoursToday,
      value: `${calculateTotalHours(teamMembers).toFixed(1)}h`,
      icon: <Clock className="h-8 w-8" style={{ color: themeColors.primary }} />
    },
    {
      title: t.teamDashboard.stats.activeProjects,
      value: activeProjects.length,
      icon: <Activity className="h-8 w-8" style={{ color: themeColors.accent }} />
    },
    {
      title: t.teamDashboard.stats.teamEfficiency,
      value: '87%',
      icon: <Zap className="h-8 w-8" style={{ color: themeColors.primary }} />
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="border-l-4"
          style={{
            backgroundColor: themeColors.background,
            borderLeftColor: themeColors.primary,
            borderColor: `${themeColors.accent}50`
          }}
        >
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p
                  className="text-sm font-medium"
                  style={{ color: getSubtextColor(themeColors.background) }}
                >
                  {stat.title}
                </p>
                <p
                  className="text-xl sm:text-2xl font-bold"
                  style={{ color: themeColors.primary }}
                >
                  {stat.value}
                </p>
              </div>
              {stat.icon}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default QuickStats 