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
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}

export interface EntryFormData {
  id?: number;
  startTime: string;
  endTime: string;
  project: string;
  description: string;
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}

export interface ClientEntryFormData {
  id?: number;
  startTime: string;
  endTime: string;
  client: string;
  description: string;
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}

export interface TaskEntryFormData {
  id?: number;
  startTime: string;       // add this
  endTime: string;         // add this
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
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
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