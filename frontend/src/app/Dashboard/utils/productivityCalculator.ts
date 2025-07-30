import { calculateDailyStats } from '@/lib/calendar/calendarUtils';
import { timeStringToDate } from '@/lib/calendar/timeHelpers';
import { ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from '@/types/calendar-types';

export interface ProductivityData {
  labels: string[];
  focusHours: number[];
  unfocusedHours: number[];
}

function getWeekStartDate(weekOffset: number): Date {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - (today.getDay() + 7 * weekOffset));
  return weekStart;
}

function filterEntriesForDate(
  entries: any[],
  targetDate: Date,
  timeField: 'startTime' | 'endTime' = 'startTime'
): any[] {
  return entries.filter(entry => {
    if (!entry[timeField]) return false;
    const entryDate = timeStringToDate(entry[timeField], targetDate);
    return entryDate.toDateString() === targetDate.toDateString();
  });
}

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

  const dailyStats = calculateDailyStats(
    dayActivities,
    dayClients,
    dayProjects,
    dayTasks,
    daySessions
  );

  const focusMinutes = dailyStats.totalMinutes.focus;
  const unfocusedMinutes = dailyStats.totalMinutes.breaks + dailyStats.totalMinutes.other;

  return { focusMinutes, unfocusedMinutes };
}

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

  for (let day = 0; day < 7; day++) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + day);

    const dayProductivity = calculateDayProductivity(
      date,
      activities,
      clients,
      projects,
      tasks,
      sessions
    );

    weekFocusMinutes += dayProductivity.focusMinutes;
    weekUnfocusedMinutes += dayProductivity.unfocusedMinutes;
  }

  return {
    focusHours: weekFocusMinutes / 60,
    unfocusedHours: weekUnfocusedMinutes / 60
  };
}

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

  for (let week = 3; week >= 0; week--) {
    const weekStart = getWeekStartDate(week);
    const weekLabel = `Week ${4 - week}`;
    
    const weekProductivity = calculateWeekProductivity(
      weekStart,
      activities,
      clientEntries,
      projectEntries,
      taskEntries,
      sessions
    );

    labels.push(weekLabel);
    focusHours.push(weekProductivity.focusHours);
    unfocusedHours.push(weekProductivity.unfocusedHours);
  }

  return {
    labels,
    focusHours,
    unfocusedHours
  };
} 