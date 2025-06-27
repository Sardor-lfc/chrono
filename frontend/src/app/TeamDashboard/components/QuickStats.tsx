"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Users, Clock, Activity, Zap } from 'lucide-react'
import { TeamMember, TeamProject } from '../types'
import { calculateTotalHours, getActiveMembers } from '../utils'

interface QuickStatsProps {
  teamMembers: TeamMember[]
  activeProjects: TeamProject[]
}

const QuickStats: React.FC<QuickStatsProps> = ({ teamMembers, activeProjects }) => {
  const stats = [
    {
      title: 'Active Members',
      value: getActiveMembers(teamMembers),
      icon: <Users className="h-8 w-8 text-green-500" />,
      color: 'text-green-600',
      borderColor: 'border-l-green-500'
    },
    {
      title: 'Total Hours Today',
      value: `${calculateTotalHours(teamMembers).toFixed(1)}h`,
      icon: <Clock className="h-8 w-8 text-blue-500" />,
      color: 'text-blue-600',
      borderColor: 'border-l-blue-500'
    },
    {
      title: 'Active Projects',
      value: activeProjects.length,
      icon: <Activity className="h-8 w-8 text-purple-500" />,
      color: 'text-purple-600',
      borderColor: 'border-l-purple-500'
    },
    {
      title: 'Team Efficiency',
      value: '87%',
      icon: <Zap className="h-8 w-8 text-orange-500" />,
      color: 'text-orange-600',
      borderColor: 'border-l-orange-500'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
      {stats.map((stat, index) => (
        <Card key={index} className={`border-l-4 ${stat.borderColor}`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>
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