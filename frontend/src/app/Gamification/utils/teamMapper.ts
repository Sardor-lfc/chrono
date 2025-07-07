import { TeamMember as TeamDashboardMember } from '@/app/TeamDashboard/types'

interface GamificationTeamMember {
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

export const mapTeamMemberToGamification = (teamMember: TeamDashboardMember): GamificationTeamMember => {
  const calculateScore = (member: TeamDashboardMember) => {
    const baseScore = member.hoursToday * 100
    const workloadBonus = member.workload * 10
    const statusBonus = member.status === 'active' ? 200 : member.status === 'break' ? 100 : 0
    
    return Math.round(baseScore + workloadBonus + statusBonus)
  }

  const generateBadges = (member: TeamDashboardMember) => {
    const badges = []
    
    if (member.hoursToday >= 8) badges.push('hard-worker')
    if (member.workload >= 80) badges.push('heavy-lifter')
    if (member.status === 'active') badges.push('online-warrior')
    if (member.teamOfWork === 'backend') badges.push('backend-ninja')
    if (member.teamOfWork === 'frontend') badges.push('frontend-wizard')
    if (member.teamOfWork === 'design') badges.push('design-master')
    if (member.teamOfWork === 'product manager') badges.push('product-guru')
    
    return badges
  }

  const calculateStreak = (member: TeamDashboardMember) => {
    const daysSinceAdded = Math.floor((Date.now() - new Date(member.dateAdded).getTime()) / (1000 * 60 * 60 * 24))
    return Math.min(daysSinceAdded, 30)
  }

  const calculateWeeklyHours = (member: TeamDashboardMember) => {
    return Math.round(member.hoursToday * 5 + Math.random() * 10)
  }

  const determineTrend = (member: TeamDashboardMember): 'up' | 'down' | 'stable' => {
    if (member.workload >= 70) return 'up'
    if (member.workload <= 30) return 'down'
    return 'stable'
  }

  return {
    id: teamMember.id?.toString() || '',
    name: teamMember.name || teamMember.firstName,
    avatar: teamMember.avatar || '/api/placeholder/40/40',
    score: calculateScore(teamMember),
    rank: 0,
    badges: generateBadges(teamMember),
    streak: calculateStreak(teamMember),
    weeklyHours: calculateWeeklyHours(teamMember),
    trend: determineTrend(teamMember)
  }
}

export const mapTeamMembersToGamification = (teamMembers: TeamDashboardMember[]): GamificationTeamMember[] => {
  const mappedMembers = teamMembers.map(mapTeamMemberToGamification)
  
  return mappedMembers
    .sort((a, b) => b.score - a.score)
    .map((member, index) => ({
      ...member,
      rank: index + 1
    }))
}

export const addCurrentUserToTeam = (
  teamMembers: GamificationTeamMember[], 
  currentUserData: Partial<GamificationTeamMember>
): GamificationTeamMember[] => {
  const currentUser: GamificationTeamMember = {
    id: 'current-user',
    name: 'You',
    avatar: '/api/placeholder/40/40',
    score: 2847,
    rank: 0,
    badges: ['early-bird', 'focus-master'],
    streak: 15,
    weeklyHours: 35,
    trend: 'stable',
    ...currentUserData
  }
  
  const allMembers = [...teamMembers, currentUser]
  
  return allMembers
    .sort((a, b) => b.score - a.score)
    .map((member, index) => ({
      ...member,
      rank: index + 1
    }))
} 