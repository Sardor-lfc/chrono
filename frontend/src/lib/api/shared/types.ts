// =================================
// SHARED TYPES FOR ALL API MODULES
// =================================
// This file contains all the common TypeScript interfaces
// used across different pages and API modules

// CLIENT PAGE TYPES
export interface ClientEntryDTO {
  id?: number;
  clientName: string;
  maxHours: number;
  hourlyRate: number;
  projects: string; // Comma-separated string
  team: string;
  status?: string;
  startTime: string;
  endTime: string;
  description: string;
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}

// TEAM DASHBOARD PAGE TYPES
export interface TeamMemberDTO {
  id?: number;
  firstName: string;
  email: string;
  teamOfWork: string;
  dateAdded?: string; // ISO date string
  status?: string;
  currentTask?: string;
  hoursToday?: number;
  workload?: number;
  lastSeen?: string; // ISO date string
  avatar?: string;
}

// PROJECTS PAGE TYPES
export interface ProjectEntryDTO {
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
  createdAt?: string;
  updatedAt?: string;
}

// ANALYTICS PAGE TYPES
export interface ActivityDTO {
  id?: number;
  startTime: string;
  endTime: string;
  category: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TimeCategoryDTO {
  id?: number;
  category: string;
  hours: number;
  color: string;
  percentage: number;
}

// AUTHENTICATION TYPES
export interface SessionWithToken {
  accessToken?: string;
}

// TASK ENTRY TYPES
export interface TaskEntryDTO {
  id?: number;
  taskName: string;
  hoursToSpend: number;
  budgetHours: number;
  project: string;
  team: string;
  status: string;
  description: string;
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}

// SESSION TYPES
export interface SessionDTO {
  id?: number;
  startTime: string;
  endTime: string;
  type: string;
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}

// =================================
// SHARED TYPE DEFINITIONS
// =================================
// This file contains TypeScript interfaces that match the backend DTOs

export interface ProjectDTO {
  id?: number;
  name: string;
  description?: string;
  startDate?: string; // ISO date string
  endDate?: string; // ISO date string
  status?: string;
  priority?: string;
  budget?: number;
  clientName?: string;
  teamMembers?: TeamMemberDTO[];
}

export interface TaskDTO {
  id?: number;
  title: string;
  description?: string;
  status?: string;
  priority?: string;
  assignedTo?: string;
  projectId?: number;
  dueDate?: string; // ISO date string
  estimatedHours?: number;
  actualHours?: number;
  tags?: string[];
}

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