import { DEFAULT_TIME_VALUES } from './constants';
import { isValidNumber, isNonNegative } from './validators';

// takes minutes and converts to something like "2h 30m" or just "45m"
export function formatDuration(minutes: number): string {
  if (!isNonNegative(minutes)) {
    return '0m';
  }

  const hours = Math.floor(minutes / DEFAULT_TIME_VALUES.MINUTES_PER_HOUR);
  const mins = Math.round(minutes % DEFAULT_TIME_VALUES.MINUTES_PER_HOUR);

  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`.trim();
  }

  return `${mins}m`;
}

// calculates how efficent you were (focus time / total work time)
export function calculateEfficiencyRate(focusTime: number, totalWorkTime: number): number {
  if (!isValidNumber(focusTime) || !isValidNumber(totalWorkTime)) {
    return 0;
  }

  if (totalWorkTime <= 0) {
    return 0;
  }

  return Math.round((focusTime / totalWorkTime) * 100);
}

// simple conversion from minutes to hours, rounded to 1 decimal
export function minutesToHours(minutes: number): number {
  if (!isNonNegative(minutes)) {
    return 0;
  }

  return Math.round((minutes / DEFAULT_TIME_VALUES.MINUTES_PER_HOUR) * 10) / 10;
}

// makes first letter uppercase - useful for period labels
export function capitalizeFirstLetter(text: string): string {
  if (!text || typeof text !== 'string') {
    return '';
  }

  return text.charAt(0).toUpperCase() + text.slice(1);
}

// returns the tailwind classes for each color variant
export function getColorClasses(color: 'blue' | 'emerald' | 'amber' | 'violet') {
  const colorMap = {
    blue: {
      text: 'text-blue-600',
      bg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    emerald: {
      text: 'text-emerald-600',
      bg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
    },
    amber: {
      text: 'text-amber-600',
      bg: 'bg-amber-100',
      iconColor: 'text-amber-600',
    },
    violet: {
      text: 'text-violet-600',
      bg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
  };

  return colorMap[color];
}

// color classes for quick action buttons (with hover states)
export function getQuickActionColorClasses(color: 'blue' | 'emerald' | 'violet') {
  const colorMap = {
    blue: 'bg-blue-50 hover:bg-blue-100',
    emerald: 'bg-emerald-50 hover:bg-emerald-100',
    violet: 'bg-violet-50 hover:bg-violet-100',
  };

  return colorMap[color];
}

// adds the 'h' suffix for chart axis labels
export function formatHoursLabel(value: number | string): string {
  return `${value}h`;
}

// adds up all numeric values in an object
export function sumObjectValues(obj: Record<string, number>): number {
  if (!obj || typeof obj !== 'object') {
    return 0;
  }

  return Object.values(obj).reduce((sum, value) => {
    return sum + (isValidNumber(value) ? value : 0);
  }, 0);
}

// get the start of a week, with offset (0 = this week, 1 = last week, etc)
export function getWeekStartDate(weekOffset: number): Date {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - (today.getDay() + 7 * weekOffset));
  return weekStart;
}

// creates labels like "Week 1", "Week 2" etc
export function generateWeekLabel(weekNumber: number): string {
  return `Week ${weekNumber}`;
}

// checks if two dates are on the same day (ignores time)
export function isSameDay(date1: Date, date2: Date): boolean {
  return date1.toDateString() === date2.toDateString();
}

// safely get array element, returns fallback if index is out of bounds
export function safeArrayAccess<T>(arr: T[], index: number, fallback: T): T {
  if (!Array.isArray(arr) || index < 0 || index >= arr.length) {
    return fallback;
  }
  return arr[index];
}
