"use client"

import React, { useState, useEffect } from 'react'
import { DashboardView, TeamMember, TeamProject } from './types'
import { useData } from '@/contexts/DataProvider'
import { mapDTOsToTeamMembers, mapDTOsToTeamProjects } from './mappers'
import DashboardHeader from './components/DashboardHeader'
import TeamStatusPanel from './components/TeamStatusPanel'
import Sidebar from './components/Sidebar'

const TeamDashboard = () => {
  const [selectedView, setSelectedView] = useState<DashboardView>('overview')
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [projects, setProjects] = useState<TeamProject[]>([])

  const { teamMembers: teamMemberDTOs, projects: projectDTOs } = useData()

  // Transform backend data to frontend format when data changes
  useEffect(() => {
    const convertedMembers = mapDTOsToTeamMembers(teamMemberDTOs)
    setTeamMembers(convertedMembers)
  }, [teamMemberDTOs])

  useEffect(() => {
    const convertedProjects = mapDTOsToTeamProjects(projectDTOs)
    setProjects(convertedProjects)
  }, [projectDTOs])

  const handleViewChange = (view: DashboardView) => {
    setSelectedView(view)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <DashboardHeader selectedView={selectedView} onViewChange={handleViewChange} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2.5">
        <div className="lg:col-span-2">
          <TeamStatusPanel teamMembers={teamMembers} />
        </div>

        <div>
          <Sidebar activeProjects={projects} teamMembers={teamMembers} />
        </div>
      </div>
    </div>
  )
}

export default TeamDashboard 