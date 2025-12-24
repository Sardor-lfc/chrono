// Task related types

import { TaskStatus, TaskSource, Timestamps } from './common';

// Re-export TaskEntryFormData from forms to avoid duplication
export type { TaskEntryFormData } from './forms';

// Main task entity
export interface Task extends Timestamps {
  id: number | string;
  taskName: string;
  hoursToSpend: number;
  budgetHours: number;
  project: string;
  team: string;
  status: TaskStatus;
  description: string;
  source: TaskSource;
  timestamp?: string;
  originalTranscription?: string;
}

// Data for creating or updating a task
export interface TaskFormData {
  taskName: string;
  hoursToSpend: number;
  budgetHours: number;
  project: string;
  team: string;
  description: string;
}

// Filter options for task list
export interface TaskFilters {
  status: string;
  project: string;
  source: string;
}

// Dialog state for task modals
export interface TaskDialogState {
  isCreateOpen: boolean;
  isEditOpen: boolean;
  isDeleteOpen: boolean;
  selectedTask: Task | null;
}

// Voice transcription that can become a task
export interface VoiceTranscription {
  key: string;
  filename: string;
  text: string;
  timestamp: string;
  size: number;
}
