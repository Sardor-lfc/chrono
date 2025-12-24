// Home/Calendar types - re-exported from shared types
// kept here for backward compatibility, new code should import from @/types

export type {
  CalendarEvent,
  TimeIndicator,
  CalendarView,
  NavigationAction,
  CalendarTabType as TabType,
  MenuAction,
  SuccessModalState,
  CalendarState,
  ProductivityTab,
  MenuItem,
} from '@/types/calendar';

export type {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData,
  PlannedSessionFormData,
  PlanScheduleFormData,
} from '@/types/forms';

// Props specific to Home page components
export interface DayColumnProps {
  title: string;
  icon: React.ElementType;
  showMoreIcon?: boolean;
  activities?: import('@/types/forms').ActivityFormData[];
  clientEntries?: import('@/types/forms').ClientEntryFormData[];
  projectEntries?: import('@/types/forms').EntryFormData[];
  taskEntries?: import('@/types/forms').TaskEntryFormData[];
  sessions?: import('@/types/forms').SessionFormData[];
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
