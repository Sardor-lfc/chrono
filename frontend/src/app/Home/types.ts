// Calendar Types - All types used by Home page components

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

export interface TimeIndicator {
  top: number;
  left: number;
  time: string;
  visible: boolean;
}

export interface ActivityFormData {
  id?: number;
  startTime: string;
  endTime: string;
  category: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EntryFormData {
  id?: number;
  startTime: string;
  endTime: string;
  project: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ClientEntryFormData {
  id?: number;
  startTime: string;
  endTime: string;
  client: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TaskEntryFormData {
  id?: number;
  startTime: string;
  endTime: string;
  taskName: string;
  hoursToSpend: number;
  budgetHours: number;
  project: string;
  team: string;
  status: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SessionFormData {
  id?: number;
  startTime: string;
  endTime: string;
  type: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PlannedSessionFormData {
  startTime: string;
  endTime: string;
  type: string;
  title: string;
  project: string;
  client: string;
  task: string;
}

export interface PlanScheduleFormData {
  description: string;
}

export interface DayColumnProps {
  title: string;
  icon: React.ElementType;
  showMoreIcon?: boolean;
  activities?: ActivityFormData[];
  clientEntries?: ClientEntryFormData[];
  projectEntries?: EntryFormData[];
  taskEntries?: TaskEntryFormData[];
  sessions?: SessionFormData[];
  onAddActivity?: () => void;
  onAddProjectEntry?: () => void;
  onAddClientEntry?: () => void;
  onAddTaskEntry?: () => void;
  onAddSession?: () => void;
  onAddPlannedSession?: () => void;
  onAddPlanSchedule?: () => void;
  onRefreshSchedule?: () => void;
  onClearSchedule?: () => void;
}

export interface CalendarProps {
  onStatsChange?: (stats: any) => void;
}

export interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  data: any;
}

// Calendar View Options
export type CalendarView = 'day' | 'week' | 'month';

// Navigation Action Types
export type NavigationAction = 'PREV' | 'NEXT' | 'TODAY';

// Tab Types
export type TabType = 'Activity' | 'Clients' | 'Projects' | 'Tasks' | 'Sessions';

// Menu Action Types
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

// Success Modal State
export interface SuccessModalState {
  isOpen: boolean;
  title: string;
  data: any;
}

// Calendar State
export interface CalendarState {
  selectedView: CalendarView;
  date: Date;
  activeTab: TabType;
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

// Productivity Tab Configuration
export interface ProductivityTab {
  id: TabType;
  label: string;
  icon: any;
  color: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose';
}

// Menu Item Configuration
export interface MenuItem {
  label: string;
  icon: any;
  action: MenuAction;
}
