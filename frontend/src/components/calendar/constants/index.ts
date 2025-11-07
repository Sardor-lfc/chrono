 

import {
  Activity,
  Users,
  FolderKanban,
  CheckSquare,
  Video,
  Plus
} from "lucide-react";
import { ProductivityTab, MenuItem, TabType } from '../types';

/**
 * Productivity Tabs Configuration
 *
 * Each tab has:
 * - id: Unique identifier
 * - label: Display name shown to user
 * - icon: Icon component from lucide-react
 * - color: Theme color for styling
 */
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
  {
    id: 'Sessions',
    label: 'Sessions',
    icon: Video,
    color: 'rose'
  },
];

/**
 * Tab Menu Items
 *
 * Defines which menu items appear when you click the three dots
 * next to each tab. Each tab can have different menu options.
 */
export const TAB_MENU_ITEMS: Record<TabType, MenuItem[]> = {
  Activity: [
    { label: 'Add Activity', icon: Plus, action: 'addActivity' }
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
  Sessions: [
    { label: 'Add Session', icon: Plus, action: 'addSession' },
    { label: 'Add Planned Session', icon: Plus, action: 'addPlannedSession' },
    { label: 'Add Plan Schedule', icon: Plus, action: 'addPlanSchedule' },
    { label: 'Refresh Schedule', icon: Plus, action: 'refreshSchedule' },
    { label: 'Clear Schedule', icon: Plus, action: 'clearSchedule' }
  ],
};

/**
 * Tab Color Schemes
 *
 * Defines the CSS classes for each color theme.
 * Each color has two states:
 * - active: When the tab is selected
 * - inactive: When the tab is not selected
 */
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

/**
 * Default Calendar View
 * The view that shows when the calendar first loads
 */
export const DEFAULT_CALENDAR_VIEW = 'week' as const;

/**
 * Default Active Tab
 * The tab that's selected when the calendar first loads
 */
export const DEFAULT_ACTIVE_TAB: TabType = 'Activity';

/**
 * Date Navigation Intervals
 * How many days to skip when clicking Previous/Next
 */
export const NAVIGATION_INTERVALS = {
  day: 1,    // Move 1 day at a time in day view
  week: 7,   // Move 7 days at a time in week view
  month: 30  // Move ~30 days at a time in month view
} as const;
