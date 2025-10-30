"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Loader2 } from 'lucide-react'
import { TeamMember } from '../types'
import { useData } from '@/contexts/DataProvider'
import TeamMemberCard from './TeamMemberCard'
import AddTeamMemberForm from './AddTeamMemberForm'

interface TeamStatusPanelProps {
  teamMembers?: TeamMember[]
}

const TeamStatusPanel: React.FC<TeamStatusPanelProps> = ({ teamMembers = [] }) => {
  const [error, setError] = useState<string | null>(null)

  // Use shared data context for refresh functionality
  const { refreshTeamMembers, teamMembersLoading: loading } = useData()

  const handleTeamMemberAdded = () => {
    refreshTeamMembers()
  }

  const handleTeamMemberUpdated = () => {
    refreshTeamMembers()
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Team Status
            </CardTitle>
            <CardDescription>
              Live view of what everyone is working on
            </CardDescription>
          </div>
          <AddTeamMemberForm onTeamMemberAdded={handleTeamMemberAdded} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            <span className="ml-2 text-sm text-gray-600">Loading team members...</span>
          </div>
        )}
        
        {error && (
          <div className="text-center py-8">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}
        
        {!loading && !error && teamMembers.length === 0 && (
          <div className="text-center py-8">
            <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-sm">No team members yet</p>
            <p className="text-gray-500 text-xs mt-1">Add your first team member to get started</p>
          </div>
        )}
        
        {!loading && !error && teamMembers.length > 0 && (
          teamMembers.map((member) => (
            <TeamMemberCard 
              key={member.id} 
              member={member} 
              onTeamMemberUpdated={handleTeamMemberUpdated}
            />
          ))
        )}
      </CardContent>
    </Card>
  )
}

export default TeamStatusPanel 