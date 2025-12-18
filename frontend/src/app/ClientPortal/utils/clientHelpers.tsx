import { ClientStatus, Project, Team } from '../types/Client'

/**
 * Get the display name for a team by its ID
 * @param teamId - The team ID to look up
 * @param teams - Array of available teams
 * @returns The team name or 'Unknown Team' if not found
 */
export function getTeamName(teamId: string, teams: Team[]): string {
  return teams.find(team => team.id === teamId)?.name || 'Unknown Team'
}

/**
 * Convert project IDs to readable project names
 * @param projectIds - Array of project IDs
 * @param projects - Array of available projects
 * @returns Comma-separated string of project names
 */
export function getProjectNames(projectIds: string[], projects: Project[]): string {
  if (!projectIds || projectIds.length === 0) {
    return 'No projects assigned'
  }
  
  const names = projectIds.map(id => {
    // Try to find by ID (exact match)
    let project = projects.find(p => p.id === id)
    
    // If not found and ID is numeric, try string comparison
    if (!project && !isNaN(Number(id))) {
      project = projects.find(p => p.id === id.toString())
    }
    
    // If still not found, try to find by name (in case the "ID" is actually a name)
    if (!project) {
      project = projects.find(p => p.name === id)
    }
    
    return project?.name || id // Return original value if it's a name, or Unknown if not found
  })
  
  return names.join(', ')
}

/**
 * Format a date string to a readable format
 * @param dateString - ISO date string
 * @returns Formatted date string (e.g., "Jan 15, 2024")
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

/**
 * Get the appropriate badge variant for a client status
 * @param status - The client status
 * @returns Badge variant string
 */
export function getStatusBadgeVariant(status: ClientStatus): "default" | "secondary" {
  return status === 'active' ? 'default' : 'secondary'
} 