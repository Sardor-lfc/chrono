"use client"

import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Clock } from 'lucide-react'
import { TeamMember } from '../types'
import { getStatusColor, getStatusIcon, getWorkloadColor } from '../utils'

interface TeamMemberCardProps {
  member: TeamMember
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  return (
    <div className="group">
      <div className="flex items-center gap-4 p-4 rounded-xl bg-white border hover:shadow-md transition-all duration-200">
        <div className="relative">
          <Avatar className="h-12 w-12">
            <AvatarImage src={member.avatar} alt={member.name} />
            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(member.status)}`}></div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900">{member.name}</h3>
            <Badge variant={member.status === 'active' ? 'default' : 'secondary'} className="gap-1">
              {getStatusIcon(member.status)}
              {member.status}
            </Badge>
          </div>
          <p className="text-sm text-gray-600 truncate">{member.currentTask}</p>
          {member.status === 'offline' && member.lastSeen && (
            <p className="text-xs text-gray-500 mt-1">Last seen {member.lastSeen}</p>
          )}
        </div>
        
        <div className="text-right">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium">{member.hoursToday}h</span>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full ${getWorkloadColor(member.workload)}`}>
            {member.workload}% capacity
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamMemberCard 