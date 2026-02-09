"use client"

import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { TeamProject, TeamMember } from '../types'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ProjectCardProps {
  project: TeamProject
  teamMembers: TeamMember[]
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, teamMembers }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  return (
    <div
      className="p-3 sm:p-4 rounded-xl"
      style={{
        background: `linear-gradient(to right, ${themeColors.secondary}30, ${themeColors.primary}20)`,
        borderColor: `${themeColors.accent}80`,
        borderWidth: '1px',
        borderStyle: 'solid'
      }}
    >
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <h3
          className="font-semibold text-sm sm:text-base"
          style={{ color: getTextColor(themeColors.background) }}
        >
          {project.name}
        </h3>
        <Badge
          variant={project.priority === 'high' ? 'destructive' : 'secondary'}
          style={project.priority !== 'high' ? {
            backgroundColor: `${themeColors.secondary}30`,
            color: themeColors.primary
          } : undefined}
        >
          {project.priority}
        </Badge>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between text-sm mb-1">
            <span style={{ color: getSubtextColor(themeColors.background) }}>
              {t.teamDashboard.activeProjects.progress}
            </span>
            <span
              className="font-medium"
              style={{ color: getTextColor(themeColors.background) }}
            >
              {project.progress}%
            </span>
          </div>
          <Progress
            value={project.progress}
            className="h-2"
            style={{
              backgroundColor: `${themeColors.secondary}40`
            }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {project.assignedMembers.map((memberId) => {
              const member = teamMembers.find(m => m.id === memberId)
              return member ? (
                <Avatar
                  key={memberId}
                  className="h-6 w-6 border-2"
                  style={{ borderColor: themeColors.background }}
                >
                  <AvatarImage src={member.avatar} alt={member.name || member.firstName} />
                  <AvatarFallback
                    className="text-xs"
                    style={{
                      backgroundColor: `${themeColors.primary}30`,
                      color: themeColors.primary
                    }}
                  >
                    {(member.name || member.firstName).split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              ) : null
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard 