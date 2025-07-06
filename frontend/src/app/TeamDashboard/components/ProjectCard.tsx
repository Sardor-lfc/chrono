"use client"

import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Calendar } from 'lucide-react'
import { TeamProject, TeamMember } from '../types'

interface ProjectCardProps {
  project: TeamProject
  teamMembers: TeamMember[]
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, teamMembers }) => {
  return (
    <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">{project.name}</h3>
        <Badge variant={project.priority === 'high' ? 'destructive' : 'secondary'}>
          {project.priority}
        </Badge>
      </div>
      
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2" />
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {project.assignedMembers.map((memberId) => {
              const member = teamMembers.find(m => m.id === memberId)
              return member ? (
                <Avatar key={memberId} className="h-6 w-6 border-2 border-white">
                  <AvatarImage src={member.avatar} alt={member.name || member.firstName} />
                  <AvatarFallback className="text-xs">
                    {(member.name || member.firstName).split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              ) : null
            })}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Calendar className="h-3 w-3" />
            Due {project.dueDate}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard 