import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { MessageCircle, Target } from 'lucide-react'
import { Project } from '../types'
import { getStatusColor, getStatusIcon } from '../utils/statusUtils'

interface ProjectsTabProps {
  projects: Project[]
  onOpenCommentSystem: (type: 'project', id: string) => void
}

const ProjectsTab: React.FC<ProjectsTabProps> = ({ projects, onOpenCommentSystem }) => {
  const StatusIcon = (status: string) => {
    const IconComponent = getStatusIcon(status)
    return <IconComponent className="h-4 w-4" />
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-2">{project.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {project.description}
                  </CardDescription>
                </div>
                <Badge className={`${getStatusColor(project.status)} border gap-1`}>
                  {StatusIcon(project.status)}
                  {project.status.replace('-', ' ')}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm font-bold">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>

              {/* Budget */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Budget</p>
                  <p className="font-semibold">${project.budget.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Spent</p>
                  <p className="font-semibold text-blue-600">${project.spent.toLocaleString()}</p>
                </div>
              </div>

              {/* Next Milestone */}
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-1">
                  <Target className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Next Milestone</span>
                </div>
                <p className="text-sm text-blue-700">{project.nextMilestone}</p>
              </div>

              {/* Team */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Team</p>
                <div className="flex items-center gap-2">
                  {project.team.map((member, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback className="text-xs">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {index === 0 && (
                        <div className="text-xs">
                          <p className="font-medium">{member.name}</p>
                          <p className="text-gray-500">{member.role}</p>
                        </div>
                      )}
                    </div>
                  ))}
                  {project.team.length > 1 && (
                    <span className="text-xs text-gray-500 ml-1">
                      +{project.team.length - 1} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">View Details</Button>
                <Button variant="outline" className="gap-2" onClick={() => onOpenCommentSystem('project', project.id)}>
                  <MessageCircle className="h-4 w-4" />
                  Message Team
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