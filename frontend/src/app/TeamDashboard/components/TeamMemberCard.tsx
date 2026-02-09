"use client"

import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Clock, Mail, Calendar, Briefcase } from 'lucide-react'
import { TeamMember } from '../types'
import { getStatusColor, getStatusIcon, getWorkloadColor, formatDate, getTeamOfWorkDisplay } from '../utils'
import EditTeamMemberForm from './EditTeamMemberForm'
import DeleteConfirmationDialog from './DeleteConfirmationDialog'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface TeamMemberCardProps {
  member: TeamMember
  onTeamMemberUpdated?: () => void
}

const TeamMemberCard = React.memo<TeamMemberCardProps>(({ member, onTeamMemberUpdated }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const firstName = member.firstName || t.teamDashboard.memberCard.unknown
  const email = member.email || t.teamDashboard.memberCard.noEmail
  const teamOfWork = member.teamOfWork || t.teamDashboard.memberCard.unknown
  const currentTask = member.currentTask || t.teamDashboard.memberCard.noTask
  const hoursToday = member.hoursToday || 0
  const workload = member.workload || 0

  return (
    <div className="group">
      <div
        className="flex flex-col gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl hover:shadow-md transition-all duration-200"
        style={{
          backgroundColor: themeColors.background,
          borderColor: `${themeColors.accent}40`,
          borderWidth: '1px',
          borderStyle: 'solid'
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
          <div className="relative flex-shrink-0">
            <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
              <AvatarImage src={member.avatar} alt={firstName} />
              <AvatarFallback
                className="font-semibold text-sm sm:text-base"
                style={{
                  backgroundColor: `${themeColors.primary}20`,
                  color: themeColors.primary
                }}
              >
                {firstName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div
              className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 ${getStatusColor(member.status)}`}
              style={{ borderColor: themeColors.background }}
            ></div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3
                className="font-semibold text-sm sm:text-base"
                style={{ color: getTextColor(themeColors.background) }}
              >
                {firstName}
              </h3>
              <Badge
                variant={member.status === 'active' ? 'default' : 'secondary'}
                className="gap-1 text-xs"
                style={member.status === 'active' ? {
                  backgroundColor: themeColors.primary,
                  color: getTextColor(themeColors.primary)
                } : {
                  backgroundColor: `${themeColors.secondary}30`,
                  color: themeColors.secondary
                }}
              >
                {getStatusIcon(member.status)}
                {member.status || t.teamDashboard.memberCard.unknown}
              </Badge>
            </div>
            <p
              className="text-xs sm:text-sm truncate"
              style={{ color: getSubtextColor(themeColors.background) }}
            >
              {currentTask}
            </p>
            {member.status === 'offline' && member.lastSeen && (
              <p
                className="text-xs mt-1"
                style={{ color: `${themeColors.secondary}90` }}
              >
                {t.teamDashboard.memberCard.lastSeen} {member.lastSeen}
              </p>
            )}
          </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 pl-13 sm:pl-0">
            <div className="flex items-center gap-3 sm:flex-col sm:items-end">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: `${themeColors.secondary}80` }} />
                <span
                  className="text-sm font-medium"
                  style={{ color: getTextColor(themeColors.background) }}
                >
                  {hoursToday}h
                </span>
              </div>
              <div
                className={`text-xs px-2 py-1 rounded-full ${getWorkloadColor(workload)}`}
              >
                {workload}% {t.teamDashboard.memberCard.capacity}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <EditTeamMemberForm
                member={member}
                onTeamMemberUpdated={onTeamMemberUpdated || (() => {})}
              />
              <DeleteConfirmationDialog
                member={member}
                onTeamMemberDeleted={onTeamMemberUpdated || (() => {})}
              />
            </div>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4 pt-2 border-t"
          style={{ borderColor: `${themeColors.accent}30` }}
        >
          <div
            className="flex items-center gap-2 text-xs sm:text-sm"
            style={{ color: getSubtextColor(themeColors.background) }}
          >
            <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
            <span className="truncate">{email}</span>
          </div>
          <div
            className="flex items-center gap-2 text-xs sm:text-sm"
            style={{ color: getSubtextColor(themeColors.background) }}
          >
            <Briefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
            <span>{getTeamOfWorkDisplay(teamOfWork, t)}</span>
          </div>
          {member.dateAdded && (
            <div
              className="flex items-center gap-2 text-xs sm:text-sm"
              style={{ color: getSubtextColor(themeColors.background) }}
            >
              <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
              <span>{t.teamDashboard.memberCard.added} {formatDate(member.dateAdded)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
})

export default TeamMemberCard 