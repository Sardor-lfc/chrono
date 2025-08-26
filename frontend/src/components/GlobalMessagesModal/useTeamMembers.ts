import { useState, useEffect } from 'react'
import { fetchTeamMembers } from '@/lib/api/team/teamApi'
import { TeamMemberDTO } from '@/lib/api/shared/types'
import { AvailableUser } from './types'

export const useTeamMembers = () => {
  const [teamMembers, setTeamMembers] = useState<AvailableUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadTeamMembers = async () => {
      try {
        setLoading(true)
        setError(null)
        const members = await fetchTeamMembers()

        // Transform TeamMemberDTO to AvailableUser format
        const transformedMembers: AvailableUser[] = members.map((member: TeamMemberDTO) => ({
          id: member.id?.toString() || '',
          name: member.firstName,
          avatar: member.avatar,
          email: member.email,
          role: member.teamOfWork,
          isOnline: member.status === 'online' || member.status === 'active',
          department: member.teamOfWork // Using teamOfWork as department
        }))

        setTeamMembers(transformedMembers)
      } catch (err) {
        console.error('Error fetching team members:', err)
        setError('Failed to load team members')
      } finally {
        setLoading(false)
      }
    }

    loadTeamMembers()
  }, [])

  return { teamMembers, loading, error, refetch: () => window.location.reload() }
}
