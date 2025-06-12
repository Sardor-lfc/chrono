export interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
  resource?: {
    type: 'activity' | 'client' | 'project' | 'task' | 'session';
    data: any;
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
}

export interface EntryFormData {
  startTime: string;
  endTime: string;
  project: string;
  description: string;
}

export interface ClientEntryFormData {
  startTime: string;
  endTime: string;
  client: string;
  description: string;
}

export interface TaskEntryFormData {
  startTime: string;
  endTime: string;
  task: string;
  description: string;
}

export interface SessionFormData {
  startTime: string;
  endTime: string;
  type: string;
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