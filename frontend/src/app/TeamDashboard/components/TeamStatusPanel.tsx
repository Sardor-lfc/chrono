"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Loader2 } from 'lucide-react'
import { TeamMember } from '../types'
import { useData } from '@/contexts/DataProvider'
import { useTheme } from '@/contexts/ThemeContext'
import TeamMemberCard from './TeamMemberCard'
import AddTeamMemberForm from './AddTeamMemberForm'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface TeamStatusPanelProps {
  teamMembers?: TeamMember[]
}

const TeamStatusPanel: React.FC<TeamStatusPanelProps> = ({ teamMembers = [] }) => {
  const { refreshTeamMembers, teamMembersLoading: loading } = useData()
  const { themeColors } = useTheme()
  const { t } = useTranslation()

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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
          <div>
            <CardTitle
              className="flex items-center gap-2 text-base sm:text-lg"
              style={{ color: getTextColor(themeColors.background) }}
            >
              <Users className="h-5 w-5" style={{ color: themeColors.primary }} />
              {t.teamDashboard.teamStatus.title}
            </CardTitle>
            <CardDescription style={{ color: getSubtextColor(themeColors.background) }}>
              {t.teamDashboard.teamStatus.subtitle}
            </CardDescription>
          </div>
          <AddTeamMemberForm onTeamMemberAdded={handleRefresh} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4 px-3 sm:px-6">
        {loading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin" style={{ color: themeColors.primary }} />
            <span
              className="ml-2 text-sm"
              style={{ color: getSubtextColor(themeColors.background) }}
            >
              {t.teamDashboard.teamStatus.loading}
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
              {t.teamDashboard.teamStatus.noMembers}
            </p>
            <p
              className="text-xs mt-1"
              style={{ color: `${themeColors.secondary}90` }}
            >
              {t.teamDashboard.teamStatus.addFirstMember}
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