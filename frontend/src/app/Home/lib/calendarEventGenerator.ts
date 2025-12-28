// Generates calendar events from different data sources

import {
  CalendarEvent,
  ActivityFormData,
  ClientEntryFormData,
  EntryFormData,
  TaskEntryFormData,
  SessionFormData
} from "../types";
import { timeStringToDate } from "./timeHelpers";

// counter for generating unique fallback IDs
let fallbackIdCounter = 0;

const getFallbackId = (prefix: string): number => {
  fallbackIdCounter += 1;
  return -(fallbackIdCounter + prefix.charCodeAt(0) * 1000);
};

// helper to check if a time string is valid
const isValidTime = (time: any): boolean => {
  return time && typeof time === 'string' && time.includes(':');
};

// helper to get a valid time or default
const getTimeOrDefault = (time: any, defaultTime: string): string => {
  return isValidTime(time) ? time : defaultTime;
};

export const generateCalendarEvents = (
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[],
  useCreatedAtDate: boolean = true
): CalendarEvent[] => {
  const events: CalendarEvent[] = [];
  const today = new Date();

  // only log when there's actual data to show
  const totalItems = (activities?.length || 0) + (clientEntries?.length || 0) +
                     (projectEntries?.length || 0) + (taskEntries?.length || 0) +
                     (sessions?.length || 0);

  if (totalItems > 0) {
    console.log('=== Calendar Event Generator ===');
    console.log('Activities:', activities?.length || 0);
    console.log('Clients:', clientEntries?.length || 0);
    console.log('Projects:', projectEntries?.length || 0);
    console.log('Tasks:', taskEntries?.length || 0);
    console.log('Sessions:', sessions?.length || 0);
  }

  // convert activities to calendar events
  (activities || []).forEach((activity) => {
    // need at least category to show something
    if (!activity.category) {
      console.warn('Skipping activity - no category:', activity);
      return;
    }

    // use entryDate if available (preferred), fall back to createdAt, then today
    let baseDate = today;
    if (activity.entryDate) {
      baseDate = new Date(activity.entryDate + 'T00:00:00');
    } else if (useCreatedAtDate && activity.createdAt) {
      baseDate = new Date(activity.createdAt);
    }

    const startTime = getTimeOrDefault(activity.startTime, '09:00');
    const endTime = getTimeOrDefault(activity.endTime, '10:00');

    events.push({
      id: activity.id ?? getFallbackId('activity'),
      title: `${activity.category}\n${startTime} - ${endTime}`,
      start: timeStringToDate(startTime, baseDate),
      end: timeStringToDate(endTime, baseDate),
      resource: {
        type: 'activity',
        data: activity,
        description: activity.category
      }
    });
  });

  // convert client entries to calendar events
  (clientEntries || []).forEach((client) => {
    // need at least client name to show something
    if (!client.client) {
      console.warn('Skipping client - no client name:', client);
      return;
    }

    // use entryDate if available (preferred), fall back to createdAt, then today
    let baseDate = today;
    if (client.entryDate) {
      baseDate = new Date(client.entryDate + 'T00:00:00');
    } else if (useCreatedAtDate && client.createdAt) {
      baseDate = new Date(client.createdAt);
    }

    const startTime = getTimeOrDefault(client.startTime, '09:00');
    const endTime = getTimeOrDefault(client.endTime, '10:00');

    events.push({
      id: client.id ?? getFallbackId('client'),
      title: `${client.client}\n${startTime} - ${endTime}`,
      start: timeStringToDate(startTime, baseDate),
      end: timeStringToDate(endTime, baseDate),
      resource: {
        type: 'client',
        data: client,
        description: client.client
      }
    });
  });

  // convert project entries to calendar events
  (projectEntries || []).forEach((project) => {
    // need at least project name to show something
    if (!project.project) {
      console.warn('Skipping project - no project name:', project);
      return;
    }

    // use entryDate if available (preferred), fall back to createdAt, then today
    let baseDate = today;
    if (project.entryDate) {
      baseDate = new Date(project.entryDate + 'T00:00:00');
    } else if (useCreatedAtDate && project.createdAt) {
      baseDate = new Date(project.createdAt);
    }

    const startTime = getTimeOrDefault(project.startTime, '09:00');
    const endTime = getTimeOrDefault(project.endTime, '17:00');

    events.push({
      id: project.id ?? getFallbackId('project'),
      title: `${project.project}\n${startTime} - ${endTime}`,
      start: timeStringToDate(startTime, baseDate),
      end: timeStringToDate(endTime, baseDate),
      resource: {
        type: 'project',
        data: project,
        description: project.project
      }
    });
  });

  // convert task entries to calendar events
  (taskEntries || []).forEach((task) => {
    // need at least task name
    if (!task.taskName) {
      console.warn('Skipping task - no name:', task);
      return;
    }

    // use entryDate if available (preferred), fall back to createdAt, then today
    let baseDate = today;
    if (task.entryDate) {
      baseDate = new Date(task.entryDate + 'T00:00:00');
    } else if (useCreatedAtDate && task.createdAt) {
      baseDate = new Date(task.createdAt);
    }

    // use startTime/endTime if available, otherwise default to 9am-5pm
    const startTime = getTimeOrDefault(task.startTime, '09:00');
    const endTime = getTimeOrDefault(task.endTime, '17:00');
    const taskStart = timeStringToDate(startTime, baseDate);
    const taskEnd = timeStringToDate(endTime, baseDate);

    events.push({
      id: task.id ?? getFallbackId('task'),
      title: `${task.taskName}\nTask`,
      start: taskStart,
      end: taskEnd,
      resource: {
        type: 'task',
        data: task,
        description: task.taskName
      }
    });
  });

  // convert sessions to calendar events
  (sessions || []).forEach((session) => {
    // need at least session type
    if (!session.type) {
      console.warn('Skipping session - no type:', session);
      return;
    }

    // use entryDate if available (preferred), fall back to createdAt, then today
    let baseDate = today;
    if (session.entryDate) {
      baseDate = new Date(session.entryDate + 'T00:00:00');
    } else if (useCreatedAtDate && session.createdAt) {
      baseDate = new Date(session.createdAt);
    }

    const startTime = getTimeOrDefault(session.startTime, '10:00');
    const endTime = getTimeOrDefault(session.endTime, '11:00');

    events.push({
      id: session.id ?? getFallbackId('session'),
      title: `${session.type}\n${startTime} - ${endTime}`,
      start: timeStringToDate(startTime, baseDate),
      end: timeStringToDate(endTime, baseDate),
      resource: {
        type: 'session',
        data: session,
        description: session.type
      }
    });
  });

  if (events.length > 0) {
    console.log('=== Generated Events ===');
    console.log('Total events:', events.length);
  }

  return events;
};
