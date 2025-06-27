"use client"

import React from 'react'
import { TeamProject, TeamMember } from '../types'
import ActiveProjectsPanel from './ActiveProjectsPanel'
import WorkloadAlert from './WorkloadAlert'
import QuickActions from './QuickActions'

interface SidebarProps {
  activeProjects: TeamProject[]
  teamMembers: TeamMember[]
}

const Sidebar: React.FC<SidebarProps> = ({ activeProjects, teamMembers }) => {
  return (
    <div className="space-y-6">
      <ActiveProjectsPanel activeProjects={activeProjects} teamMembers={teamMembers} />
      <WorkloadAlert />
      <QuickActions />
    </div>
  )
}

export default Sidebar 