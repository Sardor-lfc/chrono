
export { default as CalendarHeader } from './CalendarHeader';
export { default as ProductivityTabs } from './ProductivityTabs';
export { default as FormModals } from './FormModals';
export { DayView, WeekView, MonthView } from './CalendarViews';

// ===== Custom Hooks =====
export { useCalendarState } from './CalendarState';
export { useCalendarHandlers } from './CalendarHandlers';
export { useCalendarNavigation } from './CalendarNavigation';

// ===== Handler Hooks (from hooks folder) =====
export { useActivityHandlers } from '@/hooks/calendar/ActivityHandlers';
export { useClientHandlers } from '@/hooks/calendar/ClientHandlers';
export { useProjectHandlers } from '@/hooks/calendar/ProjectHandlers';
export { useTaskHandlers } from '@/hooks/calendar/TaskHandlers';
export { useSessionHandlers } from '@/hooks/calendar/SessionHandlers';
export { usePlaceholderHandlers } from '@/hooks/calendar/PlaceholderHandlers';

// ===== Types =====
// Export all TypeScript types for use in other components
export type {
  CalendarView,
  NavigationAction,
  TabType,
  MenuAction,
  SuccessModalState,
  CalendarState,
  ProductivityTab,
  MenuItem
} from './types';

// ===== Constants =====
// Export constants for reuse (tab configurations, colors, etc.)
export {
  PRODUCTIVITY_TABS,
  TAB_MENU_ITEMS,
  TAB_COLORS,
  DEFAULT_CALENDAR_VIEW,
  DEFAULT_ACTIVE_TAB,
  NAVIGATION_INTERVALS
} from './constants';

// ===== Utilities =====
// Export helper functions
export {
  getTabColorClasses,
  calculateNavigationDate,
  isAnyModalOpen,
  formatTabToEntityType,
  getSuccessMessage,
  validateDateRange,
  getWeekBoundaries
} from './utils'; 