import { Client, CreateClientData } from '@/types/Client';
import { ClientEntryDTO } from './api';

// Convert Spring Boot ClientEntryDTO to Frontend Client
export function mapClientEntryToClient(clientEntry: ClientEntryDTO): Client {
  return {
    id: clientEntry.id?.toString() || '',
    name: clientEntry.client,
    hours: 0, // Default value, you might want to add this field to your backend
    hourlyRate: 0, // Default value, you might want to add this field to your backend
    projects: [], // Default value, you might want to add this field to your backend
    team: '', // Default value, you might want to add this field to your backend
    status: 'active', // Default value
    lastActivity: new Date().toISOString().split('T')[0],
    timeSpent: calculateHours(clientEntry.startTime, clientEntry.endTime),
    billableAmount: 0, // Will be calculated based on hours and rate
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

// Convert Frontend CreateClientData to Spring Boot ClientEntryDTO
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

// Helper function to calculate hours between start and end time
function calculateHours(startTime: string, endTime: string): number {
  const start = new Date(startTime);
  const end = new Date(endTime);
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60)); // Convert to hours
} 