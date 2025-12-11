// Lib exports - all utils and helpers for Home page

export { timeStringToDate, calculateDuration, formatDuration } from './timeHelpers';
export { generateCalendarEvents } from './calendarEventGenerator';
export { calculateDailyStats } from './dailyStatsCalculator';
export { calculateWeeklyData } from './weeklyDataCalculator';
export {
  ACTIVITY_CATEGORIES,
  PROJECTS,
  CLIENTS,
  TASKS,
  SESSION_TYPES,
  refreshClientNames
} from './constants';
