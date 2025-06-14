export interface Client {
  id: string;
  name: string;
  hours: number; // Maximum hours dedicated
  hourlyRate: number;
  projects: string[];
  team: string;
  status: 'active' | 'archived';
  lastActivity: string;
  timeSpent: number; // in hours
  billableAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClientData {
  name: string;
  hours: number;
  hourlyRate: number;
  projects: string[];
  team: string;
}

export interface Project {
  id: string;
  name: string;
}

export interface Team {
  id: string;
  name: string;
}

export type ClientStatus = 'active' | 'archived'; 