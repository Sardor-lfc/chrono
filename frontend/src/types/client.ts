// Client related types

import { EntityStatus, Timestamps } from './common';

// Re-export form data from forms.ts
export type { ClientEntryFormData } from './forms';

// Main client entity
export interface Client extends Timestamps {
  id?: number | string;
  name: string;
  hours: number;
  hourlyRate: number;
  projects: string[];
  team: string;
  status: EntityStatus;
  lastActivity?: string;
  timeSpent?: number;
  billableAmount?: number;
}

// Data needed to create a new client
export interface CreateClientData {
  name: string;
  hours: number;
  hourlyRate: number;
  projects: string[];
  team: string;
}

// Timesheet for client portal
export interface Timesheet {
  id: string;
  week: string;
  projectName: string;
  totalHours: number;
  hourlyRate: number;
  status: 'pending' | 'approved' | 'rejected';
  breakdown: { date: string; hours: number; task: string }[];
  submittedBy: string;
}

// Invoice - shared between settings and client portal
export interface Invoice {
  id: string;
  number?: string;
  date?: string;
  dueDate?: string;
  amount: number;
  status: 'draft' | 'sent' | 'approved' | 'paid' | 'pending' | 'overdue';
  description?: string;
  projectName?: string;
  downloadUrl?: string;
  items?: { description: string; hours: number; rate: number; amount: number }[];
}
