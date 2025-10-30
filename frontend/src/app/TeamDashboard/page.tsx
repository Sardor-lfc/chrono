"use client"

import React, { useState, useEffect } from 'react'
import { DashboardView, TeamMember, TeamProject } from './types'
import { TeamMemberDTO, ProjectEntryDTO } from '@/lib/api'
import { useData } from '@/contexts/DataProvider'
import DashboardHeader from './components/DashboardHeader'
import QuickStats from './components/QuickStats'
import TeamStatusPanel from './components/TeamStatusPanel'
import Sidebar from './components/Sidebar'

const TeamDashboard = () => {
  const [selectedView, setSelectedView] = useState<DashboardView>('overview')
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [projects, setProjects] = useState<TeamProject[]>([])

  // Use shared data context instead of fetching directly
  const { teamMembers: teamMemberDTOs, teamMembersLoading, projects: projectDTOs } = useData()

  // Convert API DTO to UI type
  const convertDTOToTeamMember = (dto: TeamMemberDTO): TeamMember => ({
    id: dto.id || 0,
    name: dto.firstName,
    firstName: dto.firstName,
    email: dto.email,
    teamOfWork: dto.teamOfWork,
    dateAdded: dto.dateAdded || new Date().toISOString(),
    status: (dto.status as 'active' | 'break' | 'offline') || 'active',
    currentTask: dto.currentTask || 'Getting started',
    hoursToday: dto.hoursToday || 0,
    workload: dto.workload || 0,
    lastSeen: dto.lastSeen ? new Date(dto.lastSeen).toLocaleString() : undefined,
    avatar: dto.avatar || '/api/placeholder/32/32'
  })

  // Convert Project DTO to UI type
  const convertDTOToTeamProject = (dto: ProjectEntryDTO): TeamProject => ({
    id: dto.id?.toString() || '0',
    name: dto.name,
    progress: dto.timeSpent ? Math.min(Math.round((dto.timeSpent / dto.budgetHours) * 100), 100) : 0,
    assignedMembers: dto.team ? dto.team.split(',').map(t => t.trim()) : [],
    priority: dto.status === 'completed' ? 'low' : 'high',
    dueDate: dto.updatedAt || new Date().toISOString()
  })

  // Convert data from context when it changes
  useEffect(() => {
    const convertedMembers = teamMemberDTOs.map(convertDTOToTeamMember)
    setTeamMembers(convertedMembers)
  }, [teamMemberDTOs])

  useEffect(() => {
    const convertedProjects = projectDTOs
      .filter(project => project.status === 'in-progress')
      .map(convertDTOToTeamProject)
    setProjects(convertedProjects)
  }, [projectDTOs])

  const handleViewChange = (view: DashboardView) => {
    setSelectedView(view)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header Section */}
      <DashboardHeader selectedView={selectedView} onViewChange={handleViewChange} />

      {/* Quick Stats Section */}
      {!teamMembersLoading && <QuickStats teamMembers={teamMembers} activeProjects={projects} />}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2.5">
        {/* Team Members Panel - Takes 2/3 of the space */}
        <div className="lg:col-span-2">
          <TeamStatusPanel teamMembers={teamMembers} />
        </div>

        {/* Right Sidebar - Takes 1/3 of the space */}
        <div>
          <Sidebar activeProjects={projects} teamMembers={teamMembers} />
        </div>
      </div>
    </div>
  )
}

export default TeamDashboard 