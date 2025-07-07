import { useState, useEffect } from 'react'
import { fetchTeamMembers } from '@/lib/api/team/teamApi'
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
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchTeamData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const teamData = await fetchTeamMembers()
      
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
    } catch (err) {
      console.error('Error fetching team data:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch team data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTeamData()
  }, [])

  return {
    teamMembers,
    loading,
    error,
    refreshTeamData: fetchTeamData
  }
} 