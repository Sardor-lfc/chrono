"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Loader2 } from 'lucide-react'
import { TeamMember } from '../types'
import { fetchTeamMembers, TeamMemberDTO } from '@/lib/api'
import TeamMemberCard from './TeamMemberCard'
import AddTeamMemberForm from './AddTeamMemberForm'

interface TeamStatusPanelProps {
  teamMembers?: TeamMember[]
}

const TeamStatusPanel: React.FC<TeamStatusPanelProps> = ({ teamMembers: propTeamMembers = [] }) => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(propTeamMembers)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Convert API DTO to UI type
  const convertDTOToTeamMember = (dto: TeamMemberDTO): TeamMember => ({
    id: dto.id || 0,
    name: dto.firstName, // Use firstName as the name since DTO doesn't have a separate name field
    firstName: dto.firstName,
    email: dto.email,
    teamOfWork: dto.teamOfWork,
    dateAdded: dto.dateAdded || new Date().toISOString(),
    status: (dto.status as 'active' | 'break' | 'offline') || 'active',
    currentTask: dto.currentTask || 'Getting started',
    hoursToday: dto.hoursToday || 0,
    workload: dto.workload || 0,
    lastSeen: dto.lastSeen ? new Date(dto.lastSeen).toLocaleString() : undefined,
    avatar: dto.avatar || '/api/placeholder/32/32'
  })

  const loadTeamMembers = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const dtos = await fetchTeamMembers()
      const convertedMembers = dtos.map(convertDTOToTeamMember)
      setTeamMembers(convertedMembers)
    } catch (err) {
      console.error('Error loading team members:', err)
      setError('Failed to load team members')
      // Fallback to prop data if API fails
      setTeamMembers(propTeamMembers)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTeamMembers()
  }, [])

  const handleTeamMemberAdded = () => {
    loadTeamMembers()
  }

  const handleTeamMemberUpdated = () => {
    loadTeamMembers()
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