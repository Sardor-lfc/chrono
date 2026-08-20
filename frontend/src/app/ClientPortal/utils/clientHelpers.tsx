import { ClientStatus, Project, Team } from '../types/Client'

export function getTeamName(teamId: string, teams: Team[]): string {
  return teams.find(team => team.id === teamId)?.name || 'Unknown Team'
}

// older records saved project names where the newer ones save ids, so try both before givng up
// and just showng whatever was stored
export function getProjectNames(projectIds: string[], projects: Project[]): string {
  if (!projectIds || projectIds.length === 0) {
    return 'No projects assigned'
  }

  const names = projectIds.map(id => {
    const match = projects.find(p => p.id === id) || projects.find(p => p.name === id)
    return match?.name || id
  })

  return names.join(', ')
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export function getStatusBadgeVariant(status: ClientStatus): "default" | "secondary" {
  return status === 'active' ? 'default' : 'secondary'
}
