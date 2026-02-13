import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { MessageCircle, Target } from 'lucide-react'
import { Project } from '../types'
import { getStatusColor, getStatusIcon } from '../utils/statusUtils'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ProjectsTabProps {
  projects: Project[]
  onOpenCommentSystem: (type: 'project', id: string) => void
}

const ProjectsTab: React.FC<ProjectsTabProps> = ({ projects, onOpenCommentSystem }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const StatusIcon = (status: string) => {
    const IconComponent = getStatusIcon(status)
    return <IconComponent className="h-4 w-4" />
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="shadow-lg hover:shadow-xl transition-shadow"
            style={{
              backgroundColor: themeColors.background,
              border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
            }}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle
                    className="text-lg mb-2"
                    style={{ color: textColor }}
                  >
                    {project.name}
                  </CardTitle>
                  <CardDescription
                    className="text-sm"
                    style={{ color: subtextColor }}
                  >
                    {project.description}
                  </CardDescription>
                </div>
                <Badge
                  className="gap-1"
                  style={{
                    backgroundColor: themeColors.accent,
                    color: getTextColor(themeColors.accent),
                    border: `1px solid ${getBorderColor(themeColors.accent, '50')}`
                  }}
                >
                  {StatusIcon(project.status)}
                  {project.status.replace('-', ' ')}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-sm font-medium"
                    style={{ color: textColor }}
                  >
                    {t.clientPortal.projects.progress}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: themeColors.primary }}
                  >
                    {project.progress}%
                  </span>
                </div>
                <Progress
                  value={project.progress}
                  className="h-2"
                  style={{
                    backgroundColor: getBorderColor(themeColors.secondary, '20')
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <p className="text-xs sm:text-sm" style={{ color: subtextColor }}>
                    {t.clientPortal.projects.budget}
                  </p>
                  <p className="text-sm sm:text-base font-semibold" style={{ color: textColor }}>
                    ${project.budget.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm" style={{ color: subtextColor }}>
                    {t.clientPortal.projects.spent}
                  </p>
                  <p
                    className="text-sm sm:text-base font-semibold"
                    style={{ color: themeColors.primary }}
                  >
                    ${project.spent.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Next Milestone */}
              <div
                className="p-3 rounded-lg"
                style={{
                  backgroundColor: getBorderColor(themeColors.accent, '15'),
                  border: `1px solid ${getBorderColor(themeColors.accent, '40')}`
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Target
                    className="h-4 w-4"
                    style={{ color: themeColors.accent }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: themeColors.accent }}
                  >
                    {t.clientPortal.projects.nextMilestone}
                  </span>
                </div>
                <p className="text-sm" style={{ color: textColor }}>
                  {project.nextMilestone}
                </p>
              </div>

              {/* Team */}
              <div>
                <p
                  className="text-sm font-medium mb-2"
                  style={{ color: textColor }}
                >
                  {t.clientPortal.projects.team}
                </p>
                <div className="flex items-center gap-2">
                  {project.team.map((member, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Avatar
                        className="h-6 w-6"
                        style={{
                          border: `1px solid ${getBorderColor(themeColors.primary, '30')}`
                        }}
                      >
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback
                          className="text-xs"
                          style={{
                            backgroundColor: getBorderColor(themeColors.primary, '20'),
                            color: themeColors.primary
                          }}
                        >
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {index === 0 && (
                        <div className="text-xs">
                          <p className="font-medium" style={{ color: textColor }}>
                            {member.name}
                          </p>
                          <p style={{ color: subtextColor }}>{member.role}</p>
                        </div>
                      )}
                    </div>
                  ))}
                  {project.team.length > 1 && (
                    <span className="text-xs ml-1" style={{ color: subtextColor }}>
                      +{project.team.length - 1} {t.clientPortal.projects.more}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  className="flex-1"
                  size="sm"
                  style={{
                    backgroundColor: themeColors.primary,
                    color: getTextColor(themeColors.primary)
                  }}
                >
                  {t.clientPortal.projects.viewDetails}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => onOpenCommentSystem('project', project.id)}
                  style={{
                    borderColor: themeColors.primary,
                    color: themeColors.primary
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.clientPortal.projects.messageTeam}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default ProjectsTab 