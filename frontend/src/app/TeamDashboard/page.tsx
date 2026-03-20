"use client"

import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { DashboardView, TeamMember, TeamProject } from './types'
import { useData } from '@/contexts/DataProvider'
import { useTheme } from '@/contexts/ThemeContext'
import { mapDTOsToTeamMembers, mapDTOsToTeamProjects } from './mappers'
import { TranslationProvider } from '@/app/Personalization/i18n/TranslationContext'
import DashboardHeader from './components/DashboardHeader'
import TeamStatusPanel from './components/TeamStatusPanel'
import Sidebar from './components/Sidebar'

const TeamDashboardContent = () => {
  const { themeColors } = useTheme()
  const [selectedView, setSelectedView] = useState<DashboardView>('overview')
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [projects, setProjects] = useState<TeamProject[]>([])

  const { teamMembers: teamMemberDTOs, projects: projectDTOs } = useData()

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
    <div
      className="p-3 sm:p-4 md:p-6 min-h-screen"
      style={{ backgroundColor: themeColors.background }}
    >
      <DashboardHeader selectedView={selectedView} onViewChange={handleViewChange} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mt-2.5">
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

const TeamDashboard = () => {
  const { data: session } = useSession()

  return (
    <TranslationProvider userEmail={session?.user?.email || undefined}>
      <TeamDashboardContent />
    </TranslationProvider>
  )
}

export default TeamDashboard 