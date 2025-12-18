import { Client, CreateClientData } from '../types/Client';
import { ClientEntryDTO } from '../../../lib/api';

export function mapClientEntryToClient(clientEntry: ClientEntryDTO): Client {
  // Parse projects from comma-separated string
  const projects = clientEntry.projects ? clientEntry.projects.split(',').map(p => p.trim()).filter(p => p !== '') : [];
  
  const timeSpent = calculateHours(clientEntry.startTime, clientEntry.endTime);
  
  return {
    id: clientEntry.id?.toString() || '',
    name: clientEntry.clientName || 'Unnamed Client',
    hours: clientEntry.maxHours || 0,
    hourlyRate: clientEntry.hourlyRate || 0,
    projects,
    team: clientEntry.team || '',
    status: (clientEntry.status as 'active' | 'archived') || 'active',
    lastActivity: new Date().toISOString().split('T')[0],
    timeSpent,
    billableAmount: timeSpent * (clientEntry.hourlyRate || 0),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function mapCreateClientToClientEntry(clientData: CreateClientData): Omit<ClientEntryDTO, 'id'> {
  const now = new Date();
  const startTime = now.toISOString();
  const endTime = new Date(now.getTime() + (clientData.hours * 60 * 60 * 1000)).toISOString();
  
  return {
    clientName: clientData.name,
    maxHours: clientData.hours,
    hourlyRate: clientData.hourlyRate,
    projects: clientData.projects.join(', '), // Convert array to comma-separated string
    team: clientData.team,
    status: 'active',
    startTime,
    endTime,
    description: `Client: ${clientData.name}, Team: ${clientData.team}, Projects: ${clientData.projects.join(', ')}, Rate: $${clientData.hourlyRate}/hr, Max Hours: ${clientData.hours}h`
  };
}

function calculateHours(startTime: string, endTime: string): number {
  const start = new Date(startTime);
  const end = new Date(endTime);
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60));
} 