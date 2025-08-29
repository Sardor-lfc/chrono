// Export all calendar components and hooks
export { default as CalendarHeader } from './CalendarHeader';
export { default as ProductivityTabs } from './ProductivityTabs';
export { default as FormModals } from './FormModals';
export { DayView, WeekView, MonthView } from './CalendarViews';

// Export hooks
export { useCalendarState } from './CalendarState';
export { useCalendarHandlers } from './CalendarHandlers';
export { useCalendarNavigation } from './CalendarNavigation';

// Handler Hooks
export { useActivityHandlers } from '@/hooks/calendar/ActivityHandlers';
export { useClientHandlers } from '@/hooks/calendar/ClientHandlers';
export { useProjectHandlers } from '@/hooks/calendar/ProjectHandlers';
export { useTaskHandlers } from '@/hooks/calendar/TaskHandlers';
export { useSessionHandlers } from '@/hooks/calendar/SessionHandlers';
export { usePlaceholderHandlers } from '@/hooks/calendar/PlaceholderHandlers'; 