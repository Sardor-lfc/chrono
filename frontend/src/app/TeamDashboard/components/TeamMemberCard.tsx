"use client"

import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Clock, Mail, Calendar, Briefcase } from 'lucide-react'
import { TeamMember } from '../types'
import { getStatusColor, getStatusIcon, getWorkloadColor } from '../utils'
import EditTeamMemberForm from './EditTeamMemberForm'
import DeleteConfirmationDialog from './DeleteConfirmationDialog'

interface TeamMemberCardProps {
  member: TeamMember
  onTeamMemberUpdated?: () => void
}

const TeamMemberCard = React.memo<TeamMemberCardProps>(({ member, onTeamMemberUpdated }) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return 'Unknown'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getTeamOfWorkDisplay = (teamOfWork: string) => {
    const teamDisplayMap: { [key: string]: string } = {
      'backend': 'Backend Developer',
      'frontend': 'Frontend Developer',
      'product_manager': 'Product Manager',
      'design': 'UI/UX Designer',
      'devops': 'DevOps Engineer',
      'qa': 'Quality Assurance'
    }
    return teamDisplayMap[teamOfWork] || teamOfWork || 'Unknown'
  }

  // Safe fallback values
  const firstName = member.firstName || 'Unknown'
  const email = member.email || 'No email'
  const teamOfWork = member.teamOfWork || 'Unknown'
  const currentTask = member.currentTask || 'No current task'
  const hoursToday = member.hoursToday || 0
  const workload = member.workload || 0

  return (
    <div className="group">
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-white border hover:shadow-md transition-all duration-200">
        {/* Top section with avatar and basic info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-12 w-12">
              <AvatarImage src={member.avatar} alt={firstName} />
              <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                {firstName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(member.status)}`}></div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900">{firstName}</h3>
              <Badge variant={member.status === 'active' ? 'default' : 'secondary'} className="gap-1">
                {getStatusIcon(member.status)}
                {member.status || 'unknown'}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 truncate">{currentTask}</p>
            {member.status === 'offline' && member.lastSeen && (
              <p className="text-xs text-gray-500 mt-1">Last seen {member.lastSeen}</p>
            )}
          </div>
          
          <div className="text-right">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-gray-400" />
              <span className="text-sm font-medium">{hoursToday}h</span>
            </div>
            <div className={`text-xs px-2 py-1 rounded-full ${getWorkloadColor(workload)}`}>
              {workload}% capacity
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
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

        {/* Bottom section with additional info */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Mail className="h-4 w-4" />
            <span className="truncate">{email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Briefcase className="h-4 w-4" />
            <span>{getTeamOfWorkDisplay(teamOfWork)}</span>
          </div>
          {member.dateAdded && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>Added {formatDate(member.dateAdded)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
})

export default TeamMemberCard 