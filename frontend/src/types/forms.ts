// Form data types used across the app

import { Timestamps } from './common';

// Activity form
export interface ActivityFormData extends Timestamps {
  id?: number;
  entryDate: string;  // YYYY-MM-DD format - the actual date this entry belongs to
  startTime: string;
  endTime: string;
  category: string;
  projectName?: string;
  clientName?: string;
  description?: string;
  billable?: boolean;
  rateSnapshot?: number;
  invoiceId?: number;
}

// Project entry form
export interface EntryFormData extends Timestamps {
  id?: number;
  entryDate: string;  // YYYY-MM-DD format - the actual date this entry belongs to
  startTime: string;
  endTime: string;
  project: string;
  description: string;
}

// Client entry form
export interface ClientEntryFormData extends Timestamps {
  id?: number;
  entryDate: string;  // YYYY-MM-DD format - the actual date this entry belongs to
  startTime: string;
  endTime: string;
  client: string;
  description: string;
}

// Task entry form
export interface TaskEntryFormData extends Timestamps {
  id?: number;
  entryDate: string;  // YYYY-MM-DD format - the actual date this entry belongs to
  startTime: string;
  endTime: string;
  taskName: string;
  hoursToSpend: number;
  budgetHours: number;
  project: string;
  team: string;
  status: string;
  description: string;
}

// Session form
export interface SessionFormData extends Timestamps {
  id?: number;
  entryDate: string;  // YYYY-MM-DD format - the actual date this entry belongs to
  startTime: string;
  endTime: string;
  type: string;
}

// Planned session form
export interface PlannedSessionFormData {
  startTime: string;
  endTime: string;
  type: string;
  title: string;
  project: string;
  client: string;
  task: string;
}

// Plan schedule form
export interface PlanScheduleFormData {
  description: string;
}

// Registration form
export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  photoId?: string;
  jobTitle?: string;
  joinedDate?: string;
  company?: string;
  phoneNumber?: string;
  timezone?: string;
  bio?: string;
}

// Delete dialog state - used in multiple places
export interface DeleteDialogState<T> {
  open: boolean;
  item?: T;
}

// Recording state for voice entry
export interface RecordingState {
  isRecording: boolean;
  isProcessing: boolean;
  currentTranscript: string;
  recordingDuration: string;
  error: string | null;
}
