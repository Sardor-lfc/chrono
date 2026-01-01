import { startOfWeek, addDays, parseISO, subWeeks } from 'date-fns';
import { ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from '@/app/Home/types';
import { calculateDuration } from '@/app/Home/lib/timeHelpers';

export interface ProductivityData {
  labels: string[];
  focusHours: number[];
  unfocusedHours: number[];
}

// helper to get date from createdAt or entry date field
const getEntryDate = (entry: any): Date | null => {
  if (entry.createdAt) {
    try {
      return parseISO(entry.createdAt);
    } catch {
      // fall through
    }
  }

  if (entry.entryDate) {
    try {
      return parseISO(entry.entryDate);
    } catch {
      // fall through
    }
  }

  if (entry.date) {
    try {
      return parseISO(entry.date);
    } catch {
      // fall through
    }
  }

  return null;
};

// get duration from entry
const getEntryDuration = (entry: any): number => {
  if (!entry.startTime || !entry.endTime) {
    return 0;
  }
  return calculateDuration(entry.startTime, entry.endTime);
};

// check if a date falls within a week range
const isDateInWeek = (date: Date, weekStart: Date): boolean => {
  const weekEnd = addDays(weekStart, 6);
  return date >= weekStart && date <= weekEnd;
};

// check if an activity category is considered "focus work"
const isFocusCategory = (category: string): boolean => {
  const focusCategories = ['Coding', 'Work', 'Study', 'Design', 'Testing', 'Research', 'Development', 'Programming'];
  return focusCategories.some(fc => category.toLowerCase().includes(fc.toLowerCase()));
};

// calculates focus vs unfocused time for one week
function calculateWeekProductivity(
  weekStart: Date,
  activities: ActivityFormData[],
  clients: ClientEntryFormData[],
  projects: EntryFormData[],
  tasks: TaskEntryFormData[],
  sessions: SessionFormData[]
): { focusMinutes: number; unfocusedMinutes: number } {
  let focusMinutes = 0;
  let unfocusedMinutes = 0;

  // process activities
  activities.forEach((activity: any) => {
    const date = getEntryDate(activity);
    if (!date || !isDateInWeek(date, weekStart)) return;

    const duration = getEntryDuration(activity);
    if (duration <= 0) return;

    if (isFocusCategory(activity.category || '')) {
      focusMinutes += duration;
    } else {
      unfocusedMinutes += duration;
    }
  });

  // process client entries (counted as focus work)
  clients.forEach((client: any) => {
    const date = getEntryDate(client);
    if (!date || !isDateInWeek(date, weekStart)) return;

    const duration = getEntryDuration(client);
    if (duration > 0) {
      focusMinutes += duration;
    }
  });

  // process task entries (counted as focus work)
  tasks.forEach((task: any) => {
    const date = getEntryDate(task);
    if (!date || !isDateInWeek(date, weekStart)) return;

    const duration = getEntryDuration(task);
    if (duration > 0) {
      focusMinutes += duration;
    }
  });

  // process sessions
  sessions.forEach((session: any) => {
    const date = getEntryDate(session);
    if (!date || !isDateInWeek(date, weekStart)) return;

    const duration = getEntryDuration(session);
    if (duration <= 0) return;

    // breaks and other non-work sessions go to unfocused
    if (session.type === 'Break' || session.type === 'Other') {
      unfocusedMinutes += duration;
    } else {
      focusMinutes += duration;
    }
  });

  return { focusMinutes, unfocusedMinutes };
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

  const today = new Date();
  const WEEKS_TO_DISPLAY = 4;

  // go through each of the last 4 weeks (oldest to newest)
  for (let week = WEEKS_TO_DISPLAY - 1; week >= 0; week--) {
    const weekStart = startOfWeek(subWeeks(today, week), { weekStartsOn: 0 });
    const weekLabel = `Week ${WEEKS_TO_DISPLAY - week}`;

    const weekProductivity = calculateWeekProductivity(
      weekStart,
      activities,
      clientEntries,
      projectEntries,
      taskEntries,
      sessions
    );

    labels.push(weekLabel);
    focusHours.push(Math.round((weekProductivity.focusMinutes / 60) * 10) / 10);
    unfocusedHours.push(Math.round((weekProductivity.unfocusedMinutes / 60) * 10) / 10);
  }

  return {
    labels,
    focusHours,
    unfocusedHours,
  };
}
