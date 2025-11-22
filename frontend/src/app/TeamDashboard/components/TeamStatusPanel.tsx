"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Loader2 } from 'lucide-react'
import { TeamMember } from '../types'
import { useData } from '@/contexts/DataProvider'
import { MESSAGES } from '../constants'
import TeamMemberCard from './TeamMemberCard'
import AddTeamMemberForm from './AddTeamMemberForm'

interface TeamStatusPanelProps {
  teamMembers?: TeamMember[]
}

const TeamStatusPanel: React.FC<TeamStatusPanelProps> = ({ teamMembers = [] }) => {
  const { refreshTeamMembers, teamMembersLoading: loading } = useData()

  const handleRefresh = () => {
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
          <AddTeamMemberForm onTeamMemberAdded={handleRefresh} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            <span className="ml-2 text-sm text-gray-600">Loading team members...</span>
          </div>
        )}

        {!loading && teamMembers.length === 0 && (
          <div className="text-center py-8">
            <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-sm">{MESSAGES.EMPTY_STATE.NO_MEMBERS}</p>
            <p className="text-gray-500 text-xs mt-1">{MESSAGES.EMPTY_STATE.ADD_FIRST_MEMBER}</p>
          </div>
        )}

        {!loading && teamMembers.length > 0 && (
          teamMembers.map((member) => (
            <TeamMemberCard
              key={member.id}
              member={member}
              onTeamMemberUpdated={handleRefresh}
            />
          ))
        )}
      </CardContent>
    </Card>
  )
}

export default TeamStatusPanel 