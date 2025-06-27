"use client"

import React, { useState } from 'react'
import { DashboardView } from './types'
import { teamMembers, activeProjects } from './data/mockData'
import DashboardHeader from './components/DashboardHeader'
import QuickStats from './components/QuickStats'
import TeamStatusPanel from './components/TeamStatusPanel'
import Sidebar from './components/Sidebar'

const TeamDashboard = () => {
  const [selectedView, setSelectedView] = useState<DashboardView>('overview')

  const handleViewChange = (view: DashboardView) => {
    setSelectedView(view)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header Section */}
      <DashboardHeader selectedView={selectedView} onViewChange={handleViewChange} />
      
      {/* Quick Stats Section */}
      <QuickStats teamMembers={teamMembers} activeProjects={activeProjects} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Members Panel - Takes 2/3 of the space */}
        <div className="lg:col-span-2">
          <TeamStatusPanel teamMembers={teamMembers} />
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