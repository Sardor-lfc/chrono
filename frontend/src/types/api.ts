// API DTOs - types that match backend response structures

import { Timestamps } from './common';

// Client entry from API
export interface ClientEntryDTO extends Timestamps {
  id?: number;
  clientName: string;
  maxHours: number;
  hourlyRate: number;
  projects: string;
  team: string;
  status?: string;
  startTime: string;
  endTime: string;
  description: string;
  entryDate?: string;
}

// Team member from API
export interface TeamMemberDTO {
  id?: number;
  firstName: string;
  email: string;
  teamOfWork: string;
  dateAdded?: string;
  status?: string;
  currentTask?: string;
  hoursToday?: number;
  workload?: number;
  lastSeen?: string;
  avatar?: string;
}

// Project entry from API
export interface ProjectEntryDTO extends Timestamps {
  id?: number;
  name: string;
  budgetHours: number;
  client: string;
  tasks: string[];
  hourlyRate: number;
  team: string;
  status: 'in-progress' | 'completed';
  lastActivity: string;
  timeSpent: number;
  budgetUsed: number;
  // optional scheduling fields the backend also stores
  startTime?: string;
  endTime?: string;
  description?: string;
}

// Generic project from API
export interface ProjectDTO {
  id?: number;
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  priority?: string;
  budget?: number;
  clientName?: string;
  teamMembers?: TeamMemberDTO[];
}

// Task entry from API
export interface TaskEntryDTO extends Timestamps {
  id?: number;
  taskName: string;
  hoursToSpend: number;
  budgetHours: number;
  project: string;
  team: string;
  status: string;
  description: string;
  startTime: string;
  endTime: string;
  entryDate?: string;
}

// Generic task from API
export interface TaskDTO {
  id?: number;
  title: string;
  description?: string;
  status?: string;
  priority?: string;
  assignedTo?: string;
  projectId?: number;
  dueDate?: string;
  estimatedHours?: number;
  actualHours?: number;
  tags?: string[];
}

// Client from API
export interface ClientDTO {
  id?: number;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  status?: string;
  projects?: ProjectDTO[];
}

// Activity from API
export interface ActivityDTO extends Timestamps {
  id?: number;
  startTime: string;
  endTime: string;
  category: string;
  entryDate?: string;
  projectName?: string;
  clientName?: string;
  description?: string;
  billable?: boolean;
  rateSnapshot?: number;
  invoiceId?: number;
  durationHours?: number;
}

// Time category for analytics
export interface TimeCategoryDTO {
  id?: number;
  category: string;
  hours: number;
  color: string;
  percentage: number;
}

// Session from API
export interface SessionDTO extends Timestamps {
  id?: number;
  startTime: string;
  endTime: string;
  type: string;
  entryDate?: string;
}

// Auth session with token
export interface SessionWithToken {
  accessToken?: string;
}

// API error response
export interface ApiError {
  name: string;
  message: string;
  status: number;
  statusText: string;
  data?: ApiErrorData;
}

// Error data from API
export interface ApiErrorData {
  message?: string;
  error?: string;
  fieldErrors?: FieldError[];
}

// Field-level validation error
export interface FieldError {
  field: string;
  message: string;
}
