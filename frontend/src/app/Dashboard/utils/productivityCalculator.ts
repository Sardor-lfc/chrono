import { calculateDailyStats } from '@/lib/calendar/calendarUtils';
import { timeStringToDate } from '@/lib/calendar/timeHelpers';
import { ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from '@/types/calendar-types';
import { DEFAULT_TIME_VALUES } from '../constants';
import { getWeekStartDate, generateWeekLabel, isSameDay } from '../helpers';

export interface ProductivityData {
  labels: string[];
  focusHours: number[];
  unfocusedHours: number[];
}

// filters entries to only get ones from a specific date
function filterEntriesForDate(entries: any[], targetDate: Date, timeField: 'startTime' | 'endTime' = 'startTime'): any[] {
  return entries.filter((entry) => {
    if (!entry[timeField]) return false;
    const entryDate = timeStringToDate(entry[timeField], targetDate);
    return isSameDay(entryDate, targetDate);
  });
}

// calculates focus vs unfocused time for one day
function calculateDayProductivity(
  date: Date,
  activities: ActivityFormData[],
  clients: ClientEntryFormData[],
  projects: EntryFormData[],
  tasks: TaskEntryFormData[],
  sessions: SessionFormData[]
): { focusMinutes: number; unfocusedMinutes: number } {
  const dayActivities = filterEntriesForDate(activities, date);
  const dayClients = filterEntriesForDate(clients, date);
  const dayProjects = filterEntriesForDate(projects, date);
  const dayTasks = filterEntriesForDate(tasks, date);
  const daySessions = filterEntriesForDate(sessions, date);

  const dailyStats = calculateDailyStats(dayActivities, dayClients, dayProjects, dayTasks, daySessions);

  const focusMinutes = dailyStats.totalMinutes.focus;
  const unfocusedMinutes = dailyStats.totalMinutes.breaks + dailyStats.totalMinutes.other;

  return { focusMinutes, unfocusedMinutes };
}

// adds up all 7 days to get weekly productivity totals
function calculateWeekProductivity(
  weekStart: Date,
  activities: ActivityFormData[],
  clients: ClientEntryFormData[],
  projects: EntryFormData[],
  tasks: TaskEntryFormData[],
  sessions: SessionFormData[]
): { focusHours: number; unfocusedHours: number } {
  let weekFocusMinutes = 0;
  let weekUnfocusedMinutes = 0;

  for (let day = 0; day < DEFAULT_TIME_VALUES.DAYS_PER_WEEK; day++) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + day);

    const dayProductivity = calculateDayProductivity(date, activities, clients, projects, tasks, sessions);

    weekFocusMinutes += dayProductivity.focusMinutes;
    weekUnfocusedMinutes += dayProductivity.unfocusedMinutes;
  }

  return {
    focusHours: weekFocusMinutes / DEFAULT_TIME_VALUES.MINUTES_PER_HOUR,
    unfocusedHours: weekUnfocusedMinutes / DEFAULT_TIME_VALUES.MINUTES_PER_HOUR,
  };
}

// generates productivity data for the past 4 weeks
export function calculateWeeklyProductivityData(
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
): ProductivityData {
  const labels: string[] = [];
  const focusHours: number[] = [];
  const unfocusedHours: number[] = [];

  // go through each of the last 4 weeks
  for (let week = DEFAULT_TIME_VALUES.WEEKS_TO_DISPLAY - 1; week >= 0; week--) {
    const weekStart = getWeekStartDate(week);
    const weekLabel = generateWeekLabel(DEFAULT_TIME_VALUES.WEEKS_TO_DISPLAY - week);

    const weekProductivity = calculateWeekProductivity(weekStart, activities, clientEntries, projectEntries, taskEntries, sessions);

    labels.push(weekLabel);
    focusHours.push(weekProductivity.focusHours);
    unfocusedHours.push(weekProductivity.unfocusedHours);
  }

  return {
    labels,
    focusHours,
    unfocusedHours,
  };
} 