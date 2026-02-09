"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity } from 'lucide-react'
import { TeamProject, TeamMember } from '../types'
import ProjectCard from './ProjectCard'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ActiveProjectsPanelProps {
  activeProjects: TeamProject[]
  teamMembers: TeamMember[]
}

const ActiveProjectsPanel: React.FC<ActiveProjectsPanelProps> = ({ activeProjects, teamMembers }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  return (
    <Card
      className="shadow-lg"
      style={{
        backgroundColor: themeColors.background,
        borderColor: `${themeColors.accent}50`
      }}
    >
      <CardHeader>
        <CardTitle
          className="flex items-center gap-2"
          style={{ color: getTextColor(themeColors.background) }}
        >
          <Activity className="h-5 w-5" style={{ color: themeColors.primary }} />
          {t.teamDashboard.activeProjects.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4 px-3 sm:px-6">
        {activeProjects.map((project) => (
          <ProjectCard key={project.id} project={project} teamMembers={teamMembers} />
        ))}
      </CardContent>
    </Card>
  )
}

export default ActiveProjectsPanel 