 

import {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData,
  PlannedSessionFormData,
  PlanScheduleFormData
} from "@/types/calendar-types";

// Re-export types from main types file for convenience
export type {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData,
  PlannedSessionFormData,
  PlanScheduleFormData
};

/**
 * Calendar View Options
 * Defines which view the calendar is currently displaying
 */
export type CalendarView = 'day' | 'week' | 'month';

/**
 * Navigation Action Types
 * Used when user clicks navigation buttons (Previous, Next, Today)
 */
export type NavigationAction = 'PREV' | 'NEXT' | 'TODAY';

/**
 * Tab Types
 * Represents the different productivity tabs available in the calendar
 */
export type TabType = 'Activity' | 'Clients' | 'Projects' | 'Tasks' | 'Sessions';

/**
 * Menu Action Types
 * All possible actions that can be triggered from the tab menus
 */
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

/**
 * Success Modal State
 * Controls the visibility and content of success/error messages
 */
export interface SuccessModalState {
  isOpen: boolean;
  title: string;
  data: any;
}

/**
 * Calendar State
 * All the state values managed by the calendar
 */
export interface CalendarState {
  // View state
  selectedView: CalendarView;
  date: Date;
  activeTab: TabType;
  useCreatedAtDate: boolean;

  // Data arrays
  activities: ActivityFormData[];
  clientEntries: ClientEntryFormData[];
  projectEntries: EntryFormData[];
  taskEntries: TaskEntryFormData[];
  sessions: SessionFormData[];

  // Form visibility flags
  showActivityForm: boolean;
  showProjectForm: boolean;
  showClientForm: boolean;
  showTaskForm: boolean;
  showSessionForm: boolean;

  // Editing state (which item is being edited)
  editingActivity: ActivityFormData | null;
  editingClient: ClientEntryFormData | null;
  editingProject: EntryFormData | null;
  editingTask: TaskEntryFormData | null;
  editingSession: SessionFormData | null;

  // Modal state
  showPDFReports: boolean;
  successModal: SuccessModalState;
}

/**
 * Productivity Tab Configuration
 * Defines the properties of each tab (icon, label, color)
 */
export interface ProductivityTab {
  id: TabType;
  label: string;
  icon: any; // Lucide icon component
  color: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose';
}

/**
 * Menu Item Configuration
 * Defines items that appear in the tab dropdown menus
 */
export interface MenuItem {
  label: string;
  icon: any; // Lucide icon component
  action: MenuAction;
}
