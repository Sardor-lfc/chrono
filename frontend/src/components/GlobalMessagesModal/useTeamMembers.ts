import { useState, useEffect } from 'react'
import { fetchTeamMembers } from '@/lib/api/team/teamApi'
import { TeamMemberDTO } from '@/lib/api/shared/types'
import { AvailableUser } from './types'
import { getErrorMessage, logError } from './utils'
import { ERROR_MESSAGES } from './constants'

/**
 * Fetches and manages team members list
 */
export const useTeamMembers = () => {
  const [teamMembers, setTeamMembers] = useState<AvailableUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadTeamMembers()
  }, [])

  /**
   * Loads team members from API
   */
  const loadTeamMembers = async () => {
    try {
      setLoading(true)
      setError(null)
      const members = await fetchTeamMembers()

      // Transform API data to AvailableUser format
      const transformedMembers: AvailableUser[] = members.map((member: TeamMemberDTO) => ({
        id: member.id?.toString() || '',
        name: member.firstName,
        avatar: member.avatar,
        email: member.email,
        role: member.teamOfWork,
        isOnline: member.status === 'online' || member.status === 'active',
        department: member.teamOfWork
      }))

      setTeamMembers(transformedMembers)
    } catch (err) {
      const errorMessage = getErrorMessage(err)
      setError(ERROR_MESSAGES.LOAD_TEAM_FAILED)
      logError('useTeamMembers.loadTeamMembers', err)
    } finally {
      setLoading(false)
    }
  }

  return {
    teamMembers,
    loading,
    error,
    refetch: loadTeamMembers
  }
}
