import { Client, CreateClientData } from '@/types/Client';
import { ClientEntryDTO } from '../../../lib/api';

export function mapClientEntryToClient(clientEntry: ClientEntryDTO): Client {
  const description = clientEntry.description || '';
  
  const extractFromDescription = (pattern: RegExp, defaultValue: any = '') => {
    const match = description.match(pattern);
    return match ? match[1] : defaultValue;
  };
  
  const hoursStr = extractFromDescription(/Max Hours: (\d+)h/, '0');
  const hourlyRateStr = extractFromDescription(/Rate: \$([0-9.]+)\/hr/, '0');
  const teamStr = extractFromDescription(/Team: ([^,]+)/, '');
  
  // Fix the project extraction to only get project names before the first comma
  const projectsStr = extractFromDescription(/Projects: ([^,]+)(?:,|$)/, '');
  
  // Clean up projects - only take the first project name, no duplicates
  const projects = projectsStr ? [projectsStr.trim()].filter((p: string) => p !== '') : [];
  
  const hours = parseInt(hoursStr) || 0;
  const hourlyRate = parseFloat(hourlyRateStr) || 0;
  const timeSpent = calculateHours(clientEntry.startTime, clientEntry.endTime);
  
  return {
    id: clientEntry.id?.toString() || '',
    name: clientEntry.client,
    hours,
    hourlyRate,
    projects,
    team: teamStr,
    status: 'active',
    lastActivity: new Date().toISOString().split('T')[0],
    timeSpent,
    billableAmount: timeSpent * hourlyRate,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function mapCreateClientToClientEntry(clientData: CreateClientData): Omit<ClientEntryDTO, 'id'> {
  const now = new Date();
  const startTime = now.toISOString();
  const endTime = new Date(now.getTime() + (clientData.hours * 60 * 60 * 1000)).toISOString();
  
  return {
    startTime,
    endTime,
    client: clientData.name,
    description: `Client: ${clientData.name}, Team: ${clientData.team}, Projects: ${clientData.projects.join(', ')}, Rate: $${clientData.hourlyRate}/hr, Max Hours: ${clientData.hours}h`
  };
}

function calculateHours(startTime: string, endTime: string): number {
  const start = new Date(startTime);
  const end = new Date(endTime);
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60));
} 