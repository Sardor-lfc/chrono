import { format, startOfWeek, addDays, isSameDay, parseISO } from "date-fns";
import {
  ActivityFormData,
  ClientEntryFormData,
  EntryFormData,
  TaskEntryFormData,
  SessionFormData
} from "../types";
import { calculateDuration } from "./timeHelpers";

// helper to get date from createdAt or entry date field
const getEntryDate = (entry: any): Date | null => {
  // try createdAt first (most reliable)
  if (entry.createdAt) {
    try {
      return parseISO(entry.createdAt);
    } catch {
      // fall through
    }
  }

  // try entryDate field
  if (entry.entryDate) {
    try {
      return parseISO(entry.entryDate);
    } catch {
      // fall through
    }
  }

  // try date field
  if (entry.date) {
    try {
      return parseISO(entry.date);
    } catch {
      // fall through
    }
  }

  return null;
};

// calculate duration from start/end time strings
const getEntryDuration = (entry: any): number => {
  if (!entry.startTime || !entry.endTime) {
    return 0;
  }
  return calculateDuration(entry.startTime, entry.endTime);
};

export const calculateWeeklyData = (
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
) => {
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 0 }); // Sunday

  const labels: string[] = [];
  const workTime: number[] = [];
  const freeTime: number[] = [];

  // loop through each day of the week (Sun to Sat)
  for (let i = 0; i < 7; i++) {
    const currentDate = addDays(weekStart, i);
    const dayLabel = format(currentDate, 'EEE');
    labels.push(dayLabel);

    let dayWorkMinutes = 0;

    // count activities for this day
    activities.forEach((activity: any) => {
      const activityDate = getEntryDate(activity);
      if (activityDate && isSameDay(activityDate, currentDate)) {
        dayWorkMinutes += getEntryDuration(activity);
      }
    });

    // count client entries for this day
    clientEntries.forEach((client: any) => {
      const clientDate = getEntryDate(client);
      if (clientDate && isSameDay(clientDate, currentDate)) {
        dayWorkMinutes += getEntryDuration(client);
      }
    });

    // skip project entries - they dont have time tracking

    // count task entries for this day
    taskEntries.forEach((task: any) => {
      const taskDate = getEntryDate(task);
      if (taskDate && isSameDay(taskDate, currentDate)) {
        dayWorkMinutes += getEntryDuration(task);
      }
    });

    // count sessions for this day (excluding breaks)
    sessions.forEach((session: any) => {
      const sessionDate = getEntryDate(session);
      if (sessionDate && isSameDay(sessionDate, currentDate)) {
        const duration = getEntryDuration(session);
        // only count non-break sessions as work
        if (session.type !== 'Break') {
          dayWorkMinutes += duration;
        }
      }
    });

    const workHours = Math.round((dayWorkMinutes / 60) * 10) / 10; // round to 1 decimal
    const freeHours = Math.max(0, 24 - workHours);

    workTime.push(workHours);
    freeTime.push(freeHours);
  }

  return {
    labels,
    workTime,
    freeTime
  };
};
