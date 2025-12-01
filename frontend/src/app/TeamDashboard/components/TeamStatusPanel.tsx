"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Loader2 } from 'lucide-react'
import { TeamMember } from '../types'
import { useData } from '@/contexts/DataProvider'
import { useTheme } from '@/contexts/ThemeContext'
import { MESSAGES } from '../constants'
import TeamMemberCard from './TeamMemberCard'
import AddTeamMemberForm from './AddTeamMemberForm'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'

interface TeamStatusPanelProps {
  teamMembers?: TeamMember[]
}

const TeamStatusPanel: React.FC<TeamStatusPanelProps> = ({ teamMembers = [] }) => {
  const { refreshTeamMembers, teamMembersLoading: loading } = useData()
  const { themeColors } = useTheme()

  const handleRefresh = () => {
    refreshTeamMembers()
  }

  return (
    <Card
      className="shadow-lg"
      style={{
        backgroundColor: themeColors.background,
        borderColor: `${themeColors.accent}50`
      }}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle
              className="flex items-center gap-2"
              style={{ color: getTextColor(themeColors.background) }}
            >
              <Users className="h-5 w-5" style={{ color: themeColors.primary }} />
              Team Status
            </CardTitle>
            <CardDescription style={{ color: getSubtextColor(themeColors.background) }}>
              Live view of what everyone is working on
            </CardDescription>
          </div>
          <AddTeamMemberForm onTeamMemberAdded={handleRefresh} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin" style={{ color: themeColors.primary }} />
            <span
              className="ml-2 text-sm"
              style={{ color: getSubtextColor(themeColors.background) }}
            >
              Loading team members...
            </span>
          </div>
        )}

        {!loading && teamMembers.length === 0 && (
          <div className="text-center py-8">
            <Users
              className="h-12 w-12 mx-auto mb-4"
              style={{ color: `${themeColors.secondary}80` }}
            />
            <p
              className="text-sm"
              style={{ color: getSubtextColor(themeColors.background) }}
            >
              {MESSAGES.EMPTY_STATE.NO_MEMBERS}
            </p>
            <p
              className="text-xs mt-1"
              style={{ color: `${themeColors.secondary}90` }}
            >
              {MESSAGES.EMPTY_STATE.ADD_FIRST_MEMBER}
            </p>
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