// gantt config and colors

import { GanttConfig, EntryType, GanttViewMode } from './types';

export const GANTT_CONFIG: GanttConfig = {
  dayWidth: 48,
  rowHeight: 44,
  headerHeight: 60,
  sidebarWidth: 280,
  minBarWidth: 24
};

// same colors as calendar entries
export const ENTRY_TYPE_COLORS: Record<EntryType, string> = {
  activity: '#3B82F6',
  client: '#10B981',
  project: '#8B5CF6',
  task: '#F59E0B',
  session: '#EC4899',
  planning_task: '#6366F1'
};

// lighter versions for backgrounds
export const ENTRY_TYPE_BG_COLORS: Record<EntryType, string> = {
  activity: '#DBEAFE',
  client: '#D1FAE5',
  project: '#EDE9FE',
  task: '#FEF3C7',
  session: '#FCE7F3',
  planning_task: '#E0E7FF'
};

export const ENTRY_TYPE_LABELS: Record<EntryType, string> = {
  activity: 'Activities',
  client: 'Clients',
  project: 'Projects',
  task: 'Tasks',
  session: 'Sessions',
  planning_task: 'Planning Tasks'
};

export const ENTRY_TYPE_ICONS: Record<EntryType, string> = {
  activity: 'Activity',
  client: 'Users',
  project: 'FolderKanban',
  task: 'CheckSquare',
  session: 'Video',
  planning_task: 'ListChecks'
};

export const VIEW_MODES: { id: GanttViewMode; label: string; days: number }[] = [
  { id: 'day', label: '1 Day', days: 1 },
  { id: 'week', label: '1 Week', days: 7 },
  { id: 'month', label: '1 Month', days: 30 }
];

export const STATUS_COLORS: Record<string, string> = {
  'Not Started': '#94A3B8',
  'In Progress': '#3B82F6',
  'Completed': '#10B981',
  'On Hold': '#F59E0B',
  'Cancelled': '#EF4444'
};

export const WEEKEND_DAYS = [0, 6];

export const DEFAULT_VISIBLE_TYPES: EntryType[] = ['activity', 'client', 'project', 'task', 'session'];

export const ZOOM_LEVELS = [
  { label: 'Compact', dayWidth: 32 },
  { label: 'Normal', dayWidth: 48 },
  { label: 'Wide', dayWidth: 72 },
  { label: 'Extra Wide', dayWidth: 96 }
];
