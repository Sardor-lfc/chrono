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
}

// TEAM DASHBOARD PAGE TYPES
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