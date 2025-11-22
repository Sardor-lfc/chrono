import { TeamMember, TeamProject } from './types'
import { TeamMemberDTO, ProjectEntryDTO } from '@/lib/api'
import { DEFAULTS } from './constants'

// Converts backend DTO to frontend TeamMember type
export const mapDTOToTeamMember = (dto: TeamMemberDTO): TeamMember => ({
  id: dto.id || 0,
  name: dto.firstName,
  firstName: dto.firstName,
  email: dto.email,
  teamOfWork: dto.teamOfWork,
  dateAdded: dto.dateAdded || new Date().toISOString(),
  status: (dto.status as 'active' | 'break' | 'offline') || DEFAULTS.STATUS as 'active' | 'break' | 'offline',
  currentTask: dto.currentTask || DEFAULTS.CURRENT_TASK,
  hoursToday: dto.hoursToday || DEFAULTS.HOURS_TODAY,
  workload: dto.workload || DEFAULTS.WORKLOAD,
  lastSeen: dto.lastSeen ? new Date(dto.lastSeen).toLocaleString() : undefined,
  avatar: dto.avatar || DEFAULTS.AVATAR_URL
})

// Converts backend Project DTO to frontend TeamProject type
export const mapDTOToTeamProject = (dto: ProjectEntryDTO): TeamProject => ({
  id: dto.id?.toString() || '0',
  name: dto.name,
  progress: calculateProjectProgress(dto.timeSpent, dto.budgetHours),
  assignedMembers: parseTeamMembers(dto.team),
  priority: dto.status === 'completed' ? 'low' : 'high',
  dueDate: dto.updatedAt || new Date().toISOString()
})

// Helper: calculates project progress percentage
const calculateProjectProgress = (
  timeSpent: number = 0,
  budgetHours: number = 1
): number => {
  if (budgetHours === 0) return 0
  return Math.min(Math.round((timeSpent / budgetHours) * 100), 100)
}

// Helper: parses comma-separated team string into array
const parseTeamMembers = (team?: string): string[] => {
  if (!team) return []
  return team.split(',').map(member => member.trim())
}

// Converts multiple DTOs to team members
export const mapDTOsToTeamMembers = (dtos: TeamMemberDTO[]): TeamMember[] => {
  return dtos.map(mapDTOToTeamMember)
}

// Converts multiple project DTOs to team projects
export const mapDTOsToTeamProjects = (dtos: ProjectEntryDTO[]): TeamProject[] => {
  return dtos
    .filter(project => project.status === 'in-progress')
    .map(mapDTOToTeamProject)
}
