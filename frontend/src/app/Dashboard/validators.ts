import { DailyStats, WeeklyData, PeriodType } from './types';
import { DEFAULT_TIME_VALUES } from './constants';

// make sure value is actually a number and not NaN or Infinity
export function isValidNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

// checks that number is zero or positive
export function isNonNegative(value: number): boolean {
  return isValidNumber(value) && value >= 0;
}

// make sure minutes dont exceed 24 hours worth (1440 minutes)
export function isValidMinutes(minutes: number): boolean {
  const maxMinutesPerDay = DEFAULT_TIME_VALUES.HOURS_PER_DAY * DEFAULT_TIME_VALUES.MINUTES_PER_HOUR;
  return isNonNegative(minutes) && minutes <= maxMinutesPerDay;
}

// validate hours are within 0-24 range
export function isValidHours(hours: number): boolean {
  return isNonNegative(hours) && hours <= DEFAULT_TIME_VALUES.HOURS_PER_DAY;
}

// efficiency should be a percentage between 0-100
export function isValidEfficiencyRate(rate: number): boolean {
  return isValidNumber(rate) && rate >= 0 && rate <= 100;
}

// checks if period is one of the valid types
export function isValidPeriodType(period: string): period is PeriodType {
  return period === 'today' || period === 'week' || period === 'month';
}

// makes sure daily stats object has all the fields we need
export function isValidDailyStats(stats: unknown): stats is DailyStats {
  if (!stats || typeof stats !== 'object') return false;

  const s = stats as DailyStats;

  // make sure totalMinutes exists and is an object
  if (!s.totalMinutes || typeof s.totalMinutes !== 'object') return false;
  const requiredFields = ['work', 'focus', 'meetings', 'breaks', 'other'];
  for (const field of requiredFields) {
    if (!isValidMinutes(s.totalMinutes[field as keyof typeof s.totalMinutes])) {
      return false;
    }
  }

  // verify all the stats objects are present
  return !!(
    s.clientStats &&
    s.projectStats &&
    s.taskStats &&
    s.categoryStats &&
    s.customCategories
  );
}

// validate weekly data has correct structure
export function isValidWeeklyData(data: unknown): data is WeeklyData {
  if (!data || typeof data !== 'object') return false;

  const w = data as WeeklyData;

  // labels should be an array with 7 items (one for each day)
  if (!Array.isArray(w.labels) || w.labels.length !== DEFAULT_TIME_VALUES.DAYS_PER_WEEK) {
    return false;
  }

  // workTime also needs 7 entries
  if (!Array.isArray(w.workTime) || w.workTime.length !== DEFAULT_TIME_VALUES.DAYS_PER_WEEK) {
    return false;
  }

  // same for freeTime
  if (!Array.isArray(w.freeTime) || w.freeTime.length !== DEFAULT_TIME_VALUES.DAYS_PER_WEEK) {
    return false;
  }

  // check that all hour values are valid numbers
  const allHours = [...w.workTime, ...w.freeTime];
  return allHours.every(isValidHours);
}

// checks if all values in object are valid numbers
export function hasValidNumericValues(obj: Record<string, number>): boolean {
  if (!obj || typeof obj !== 'object') return false;
  return Object.values(obj).every(isValidNumber);
}

// type guard for metric card colors
export function isValidMetricColor(color: string): color is 'blue' | 'emerald' | 'amber' | 'violet' {
  return ['blue', 'emerald', 'amber', 'violet'].includes(color);
}

// type guard for quick action button colors (only 3 options here)
export function isValidQuickActionColor(color: string): color is 'blue' | 'emerald' | 'violet' {
  return ['blue', 'emerald', 'violet'].includes(color);
}
