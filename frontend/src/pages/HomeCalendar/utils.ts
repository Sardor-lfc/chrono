import { format, addHours, startOfDay } from "date-fns";
import { CalendarEvent, ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from "./types";

// Helper function to convert time string to Date
export const timeStringToDate = (timeStr: string, baseDate: Date = new Date()) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const date = new Date(baseDate);
  date.setHours(hours, minutes, 0, 0);
  return date;
};

// Helper function to calculate duration in minutes
export const calculateDuration = (startTime: string, endTime: string) => {
  const start = timeStringToDate(startTime);
  const end = timeStringToDate(endTime);
  return (end.getTime() - start.getTime()) / (1000 * 60);
};

// Format minutes to hours and minutes
export const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours > 0) {
    return `${hours} hr ${mins > 0 ? `${mins} min` : ''}`.trim();
  }
  return `${mins} min`;
};

// Get top entries with percentages
export const getTopEntries = (stats: { [key: string]: number }, limit: number = 3) => {
  const total = Object.values(stats).reduce((sum, val) => sum + val, 0);
  return Object.entries(stats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([name, minutes]) => ({
      name,
      minutes,
      percentage: total > 0 ? Math.round((minutes / total) * 100) : 0
    }));
};

// Convert all entries to calendar events
export const generateCalendarEvents = (
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
): CalendarEvent[] => {
  const events: CalendarEvent[] = [];
  const today = new Date();

  // Add activities
  activities.forEach((activity) => {
    events.push({
      title: `${activity.category}\n${activity.startTime} - ${activity.endTime}`,
      start: timeStringToDate(activity.startTime, today),
      end: timeStringToDate(activity.endTime, today),
      resource: { type: 'activity', data: activity }
    });
  });

  // Add client entries
  clientEntries.forEach((client) => {
    events.push({
      title: `${client.client}\n${client.startTime} - ${client.endTime}`,
      start: timeStringToDate(client.startTime, today),
      end: timeStringToDate(client.endTime, today),
      resource: { type: 'client', data: client }
    });
  });

  // Add project entries
  projectEntries.forEach((project) => {
    events.push({
      title: `${project.project}\n${project.startTime} - ${project.endTime}`,
      start: timeStringToDate(project.startTime, today),
      end: timeStringToDate(project.endTime, today),
      resource: { type: 'project', data: project }
    });
  });

  // Add task entries
  taskEntries.forEach((task) => {
    events.push({
      title: `${task.task}\n${task.startTime} - ${task.endTime}`,
      start: timeStringToDate(task.startTime, today),
      end: timeStringToDate(task.endTime, today),
      resource: { type: 'task', data: task }
    });
  });

  // Add sessions
  sessions.forEach((session) => {
    events.push({
      title: `${session.type}\n${session.startTime} - ${session.endTime}`,
      start: timeStringToDate(session.startTime, today),
      end: timeStringToDate(session.endTime, today),
      resource: { type: 'session', data: session }
    });
  });

  return events;
};

// Calculate daily statistics
export const calculateDailyStats = (
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
) => {
  const totalMinutes = {
    work: 0,
    focus: 0,
    meetings: 0,
    breaks: 0,
    other: 0
  };

  const clientStats: { [key: string]: number } = {};
  const projectStats: { [key: string]: number } = {};
  const taskStats: { [key: string]: number } = {};
  const categoryStats: { [key: string]: number } = {};

  // Calculate activity stats
  activities.forEach((activity) => {
    const duration = calculateDuration(activity.startTime, activity.endTime);
    categoryStats[activity.category] = (categoryStats[activity.category] || 0) + duration;
    
    // Categorize activities
    if (['Coding', 'Work', 'Study', 'Design', 'Testing', 'Research'].includes(activity.category)) {
      totalMinutes.work += duration;
      if (activity.category === 'Coding') totalMinutes.focus += duration;
    } else if (['Meeting'].includes(activity.category)) {
      totalMinutes.meetings += duration;
    } else if (['Break'].includes(activity.category)) {
      totalMinutes.breaks += duration;
    } else {
      totalMinutes.other += duration;
    }
  });

  // Calculate client stats
  clientEntries.forEach((client) => {
    const duration = calculateDuration(client.startTime, client.endTime);
    clientStats[client.client] = (clientStats[client.client] || 0) + duration;
    totalMinutes.work += duration;
  });

  // Calculate project stats
  projectEntries.forEach((project) => {
    const duration = calculateDuration(project.startTime, project.endTime);
    projectStats[project.project] = (projectStats[project.project] || 0) + duration;
    totalMinutes.focus += duration;
  });

  // Calculate task stats
  taskEntries.forEach((task) => {
    const duration = calculateDuration(task.startTime, task.endTime);
    taskStats[task.task] = (taskStats[task.task] || 0) + duration;
    totalMinutes.work += duration;
  });

  // Calculate session stats
  sessions.forEach((session) => {
    const duration = calculateDuration(session.startTime, session.endTime);
    if (session.type === 'Meeting') {
      totalMinutes.meetings += duration;
    } else if (session.type === 'Break') {
      totalMinutes.breaks += duration;
    } else {
      totalMinutes.other += duration;
    }
  });

  return {
    totalMinutes,
    clientStats,
    projectStats,
    taskStats,
    categoryStats
  };
}; 