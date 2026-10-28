// Calendar component constants - tabs, menu items, colors

import {
  Activity,
  Users,
  FolderKanban,
  CheckSquare,
  Video,
  Plus
} from "lucide-react";
import { ProductivityTab, MenuItem, TabType } from '../types';

// Productivity Tabs Configuration
export const PRODUCTIVITY_TABS: ProductivityTab[] = [
  {
    id: 'Activity',
    label: 'Activity',
    icon: Activity,
    color: 'blue'
  },
  {
    id: 'Clients',
    label: 'Clients',
    icon: Users,
    color: 'emerald'
  },
  {
    id: 'Projects',
    label: 'Projects',
    icon: FolderKanban,
    color: 'purple'
  },
  {
    id: 'Tasks',
    label: 'Tasks',
    icon: CheckSquare,
    color: 'amber'
  },
];

// Tab Menu Items - different options for each tab's dropdown
export const TAB_MENU_ITEMS: Record<TabType, MenuItem[]> = {
  Activity: [
    { label: 'Add Activity', icon: Plus, action: 'addActivity' },
    { label: 'Templates', icon: Plus, action: 'templates' },
    { label: 'Copy Previous Day', icon: Plus, action: 'copyPreviousDay' },
    { label: 'Copy Previous Week', icon: Plus, action: 'copyPreviousWeek' },
    { label: 'Connected Calendars', icon: Plus, action: 'calendarFeeds' },
    { label: 'Add Planned Session', icon: Video, action: 'addPlannedSession' },
    { label: 'Add Plan Schedule', icon: Plus, action: 'addPlanSchedule' },
    { label: 'Refresh Schedule', icon: Plus, action: 'refreshSchedule' }
  ],
  Clients: [
    { label: 'Add Client Meeting', icon: Plus, action: 'addClient' },
    { label: 'New Client Call', icon: Video, action: 'addClient' }
  ],
  Projects: [
    { label: 'Add Project Task', icon: Plus, action: 'addProject' },
    { label: 'Project Review', icon: CheckSquare, action: 'addProject' }
  ],
  Tasks: [
    { label: 'Add Task', icon: Plus, action: 'addTask' },
    { label: 'Quick Task', icon: Plus, action: 'addTask' }
  ],
};

// Tab Color Schemes
export const TAB_COLORS = {
  blue: {
    active: 'bg-blue-500 text-white',
    inactive: 'text-blue-600 hover:bg-blue-50'
  },
  emerald: {
    active: 'bg-emerald-500 text-white',
    inactive: 'text-emerald-600 hover:bg-emerald-50'
  },
  purple: {
    active: 'bg-purple-500 text-white',
    inactive: 'text-purple-600 hover:bg-purple-50'
  },
  amber: {
    active: 'bg-amber-500 text-white',
    inactive: 'text-amber-600 hover:bg-amber-50'
  },
  rose: {
    active: 'bg-rose-500 text-white',
    inactive: 'text-rose-600 hover:bg-rose-50'
  },
} as const;

// Colors for each entry type shown in calendar
// Each type gets its own color so you can easily see what's what
export const ENTRY_TYPE_COLORS: Record<string, string> = {
  activity: '#3B82F6',  // blue - for activities
  client: '#10B981',    // emerald/green - for client meetings
  project: '#8B5CF6',   // purple - for projects
  task: '#F59E0B',      // amber/orange - for tasks
  calendar: '#94A3B8',
};

// helper function to get color for an entry type
export const getEntryTypeColor = (type: string | undefined): string => {
  if (!type) return '#6B7280'; // gray fallback if no type
  return ENTRY_TYPE_COLORS[type] || '#6B7280';
};

export const DEFAULT_CALENDAR_VIEW = 'week' as const;
export const DEFAULT_ACTIVE_TAB: TabType = 'Activity';

export const NAVIGATION_INTERVALS = {
  day: 1,
  week: 7,
  month: 30
} as const;
