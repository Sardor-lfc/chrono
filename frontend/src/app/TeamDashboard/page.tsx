"use client"

import React, { useState, useEffect } from 'react'
import { DashboardView, TeamMember } from './types'
import { activeProjects } from './data/mockData'
import { fetchTeamMembers, TeamMemberDTO } from '@/lib/api'
import DashboardHeader from './components/DashboardHeader'
import QuickStats from './components/QuickStats'
import TeamStatusPanel from './components/TeamStatusPanel'
import Sidebar from './components/Sidebar'

const TeamDashboard = () => {
  const [selectedView, setSelectedView] = useState<DashboardView>('overview')
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  // Convert API DTO to UI type
  const convertDTOToTeamMember = (dto: TeamMemberDTO): TeamMember => ({
    id: dto.id || 0,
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

  // Load team members from database
  const loadTeamMembers = async () => {
    setLoading(true)
    try {
      const dtos = await fetchTeamMembers()
      const convertedMembers = dtos.map(convertDTOToTeamMember)
      setTeamMembers(convertedMembers)
    } catch (error) {
      console.error('Error loading team members:', error)
      setTeamMembers([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTeamMembers()
  }, [])

  const handleViewChange = (view: DashboardView) => {
    setSelectedView(view)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header Section */}
      <DashboardHeader selectedView={selectedView} onViewChange={handleViewChange} />
      
      {/* Quick Stats Section */}
      {!loading && <QuickStats teamMembers={teamMembers} activeProjects={activeProjects} />}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Members Panel - Takes 2/3 of the space */}
        <div className="lg:col-span-2">
          <TeamStatusPanel />
        </div>

        {/* Right Sidebar - Takes 1/3 of the space */}
        <div>
          <Sidebar activeProjects={activeProjects} teamMembers={teamMembers} />
        </div>
      </div>
    </div>
  )
}

export default TeamDashboard 