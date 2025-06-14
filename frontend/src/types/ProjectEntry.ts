export interface ProjectEntry {
  id?: number;
  name: string;
  budgetHours: number;
  client: string;
  tasks: string[];
  hourlyRate: number;
  team: string;
  status: 'in-progress' | 'completed';
  lastActivity: string;
  timeSpent: number; // in hours
  budgetUsed: number; // in currency
  createdAt?: string;
  updatedAt?: string;
  // Legacy fields for backward compatibility
  startTime?: string;
  endTime?: string;
  project?: string;
  description?: string;
}

export interface CreateProjectData {
  name: string;
  budgetHours: number;
  client: string;
  tasks: string[];
  hourlyRate: number;
  team: string;
} 