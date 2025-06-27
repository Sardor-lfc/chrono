"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity } from 'lucide-react'
import { TeamProject, TeamMember } from '../types'
import ProjectCard from './ProjectCard'

interface ActiveProjectsPanelProps {
  activeProjects: TeamProject[]
  teamMembers: TeamMember[]
}

const ActiveProjectsPanel: React.FC<ActiveProjectsPanelProps> = ({ activeProjects, teamMembers }) => {
  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Active Projects
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeProjects.map((project) => (
          <ProjectCard key={project.id} project={project} teamMembers={teamMembers} />
        ))}
      </CardContent>
    </Card>
  )
}

export default ActiveProjectsPanel 