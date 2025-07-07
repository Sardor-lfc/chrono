import { ProjectEntry } from '@/types/ProjectEntry';
import { Project } from '../types';

export const mapProjectEntryToProject = (projectEntry: ProjectEntry): Project => {
  const progress = projectEntry.budgetHours > 0 
    ? Math.min(Math.round((projectEntry.timeSpent / projectEntry.budgetHours) * 100), 100)
    : 0;

  const totalBudget = projectEntry.budgetHours * projectEntry.hourlyRate;
  const totalSpent = projectEntry.timeSpent * projectEntry.hourlyRate;

  const getTimelineStatus = (status: string, progress: number) => {
    if (status === 'completed') return 'Completed';
    if (progress > 80) return 'On Track';
    if (progress < 30) return '2 days behind';
    return 'On Track';
  };

  const mapStatus = (status: string): 'on-track' | 'delayed' | 'completed' => {
    if (status === 'completed') return 'completed';
    if (progress < 30) return 'delayed';
    return 'on-track';
  };

  const getNextMilestone = (progress: number, tasks: string[]) => {
    if (progress >= 100) return 'Project Completed';
    if (progress >= 80) return 'Final Review & Testing';
    if (progress >= 60) return 'Quality Assurance';
    if (progress >= 40) return 'Development Phase';
    if (progress >= 20) return 'Design Review';
    return tasks.length > 0 ? tasks[0] : 'Project Kickoff';
  };

  const parseTeamMembers = (teamString: string) => {
    if (!teamString) return [];
    
    const teamNames = teamString.split(',').map(name => name.trim());
    return teamNames.map((name, index) => ({
      name,
      role: index === 0 ? 'Project Lead' : 'Team Member',
      avatar: `/api/placeholder/32/32`
    }));
  };

  return {
    id: projectEntry.id?.toString() || '',
    name: projectEntry.name,
    description: projectEntry.tasks.join(', ') || `Project for ${projectEntry.client}`,
    progress,
    budget: totalBudget,
    spent: totalSpent,
    timeline: getTimelineStatus(projectEntry.status, progress),
    status: mapStatus(projectEntry.status),
    nextMilestone: getNextMilestone(progress, projectEntry.tasks),
    team: parseTeamMembers(projectEntry.team)
  };
};

export const mapProjectEntriesToProjects = (projectEntries: ProjectEntry[]): Project[] => {
  return projectEntries.map(mapProjectEntryToProject);
};

export const filterProjectsByClient = (projects: Project[], clientName: string): Project[] => {
  if (!clientName) return projects;
  return projects.filter(project => 
    project.description.toLowerCase().includes(clientName.toLowerCase()) ||
    project.name.toLowerCase().includes(clientName.toLowerCase())
  );
}; 