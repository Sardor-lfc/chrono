// Calendar and Home page types

import { Timestamps } from './common';
import { ActivityFormData, ClientEntryFormData, TaskEntryFormData, SessionFormData, EntryFormData } from './forms';

// Calendar event for big-calendar
export interface CalendarEvent {
  id?: number;
  title: string;
  start: Date;
  end: Date;
  resource?: {
    type: 'activity' | 'client' | 'project' | 'task' | 'session';
    data: any;
    description?: string;
  };
}

// Current time indicator position
export interface TimeIndicator {
  top: number;
  left: number;
  time: string;
  visible: boolean;
}

// Calendar view modes
export type CalendarView = 'day' | 'week' | 'month' | 'gantt';

// Navigation actions
export type NavigationAction = 'PREV' | 'NEXT' | 'TODAY';

// Tab types for the calendar
export type CalendarTabType = 'Activity' | 'Clients' | 'Projects' | 'Tasks' | 'Sessions';

// Menu actions in calendar
export type MenuAction =
  | 'addActivity'
  | 'addClient'
  | 'addProject'
  | 'addTask'
  | 'addSession'
  | 'addPlannedSession'
  | 'addPlanSchedule'
  | 'refreshSchedule'
  | 'clearSchedule';

// Success modal state
export interface SuccessModalState {
  isOpen: boolean;
  title: string;
  data: any;
}

// Full calendar state
export interface CalendarState {
  selectedView: CalendarView;
  date: Date;
  activeTab: CalendarTabType;
  useCreatedAtDate: boolean;
  activities: ActivityFormData[];
  clientEntries: ClientEntryFormData[];
  projectEntries: EntryFormData[];
  taskEntries: TaskEntryFormData[];
  sessions: SessionFormData[];
  showActivityForm: boolean;
  showProjectForm: boolean;
  showClientForm: boolean;
  showTaskForm: boolean;
  showSessionForm: boolean;
  editingActivity: ActivityFormData | null;
  editingClient: ClientEntryFormData | null;
  editingProject: EntryFormData | null;
  editingTask: TaskEntryFormData | null;
  editingSession: SessionFormData | null;
  showPDFReports: boolean;
  successModal: SuccessModalState;
}

// Tab configuration
export interface ProductivityTab {
  id: CalendarTabType;
  label: string;
  icon: any;
  color: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose';
}

// Menu item
export interface MenuItem {
  label: string;
  icon: any;
  action: MenuAction;
}
