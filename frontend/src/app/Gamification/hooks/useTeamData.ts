import { useState, useEffect } from 'react'
import { useData } from '@/contexts/DataProvider'
import { TeamMember as TeamDashboardMember } from '@/app/TeamDashboard/types'
import { mapTeamMembersToGamification, addCurrentUserToTeam } from '../utils/teamMapper'

interface TeamMember {
  id: string
  name: string
  avatar: string
  score: number
  rank: number
  badges: string[]
  streak: number
  weeklyHours: number
  trend: 'up' | 'down' | 'stable'
}

export const useTeamData = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])

  // Use shared data context instead of fetching directly
  const { teamMembers: teamData, teamMembersLoading: loading, teamMembersError: error } = useData()

  useEffect(() => {
    if (teamData && teamData.length > 0) {
      const convertedMembers = teamData.map(member => ({
        ...member,
        name: member.firstName
      })) as TeamDashboardMember[]

      const gamificationMembers = mapTeamMembersToGamification(convertedMembers)

      const finalMembers = addCurrentUserToTeam(gamificationMembers, {
        score: 2847,
        badges: ['early-bird', 'focus-master'],
        streak: 15,
        weeklyHours: 35,
        trend: 'stable'
      })

      setTeamMembers(finalMembers)
    }
  }, [teamData])

  return {
    teamMembers,
    loading,
    error,
    refreshTeamData: () => {} // No longer needed as data is managed by context
  }
} 