"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users } from 'lucide-react'
import { TeamMember } from '../types'
import TeamMemberCard from './TeamMemberCard'

interface TeamStatusPanelProps {
  teamMembers: TeamMember[]
}

const TeamStatusPanel: React.FC<TeamStatusPanelProps> = ({ teamMembers }) => {
  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Team Status
        </CardTitle>
        <CardDescription>
          Live view of what everyone is working on
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {teamMembers.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </CardContent>
    </Card>
  )
}

export default TeamStatusPanel 