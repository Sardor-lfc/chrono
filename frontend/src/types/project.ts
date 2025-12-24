// Project related types

import { ProjectStatus, Timestamps } from './common';

// Main project entity used in Projects page
export interface Project extends Timestamps {
  id?: number;
  name: string;
  budgetHours: number;
  client: string;
  tasks: string[];
  hourlyRate: number;
  team: string;
  status: ProjectStatus;
  lastActivity: string;
  timeSpent: number;
  budgetUsed: number;
  // Legacy fields for backward compatibility
  startTime?: string;
  endTime?: string;
  project?: string;
  description?: string;
}

// Data needed to create a new project
export interface CreateProjectData {
  name: string;
  budgetHours: number;
  client: string;
  tasks: string[];
  hourlyRate: number;
  team: string;
}

// Project as shown in client portal - has different fields
export interface ClientPortalProject {
  id: string;
  name: string;
  description: string;
  progress: number;
  budget: number;
  spent: number;
  timeline: string;
  status: 'on-track' | 'delayed' | 'completed';
  nextMilestone: string;
  team: { name: string; role: string; avatar: string }[];
}

// Simple project reference used in dropdowns
export interface ProjectRef {
  id: string;
  name: string;
}

// Project in team dashboard context
export interface TeamProject {
  id: string;
  name: string;
  progress: number;
  assignedMembers: string[];
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
}

// Project profitability for analytics
export interface ProjectProfitability {
  name: string;
  client: string;
  revenue: number;
  cost: number;
  profit: number;
  margin: number;
  status: ProjectStatus;
  budgetHours: number;
  timeSpent: number;
  hourlyRate: number;
}
