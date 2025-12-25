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

  // DEBUG: log what we received
  console.log('=== Calendar Event Generator ===');
  console.log('Activities:', activities?.length || 0, activities);
  console.log('Clients:', clientEntries?.length || 0, clientEntries);
  console.log('Projects:', projectEntries?.length || 0, projectEntries);
  console.log('Tasks:', taskEntries?.length || 0, taskEntries);
  console.log('Sessions:', sessions?.length || 0, sessions);

  // convert activities to calendar events
  (activities || []).forEach((activity) => {
    // need at least category to show something
    if (!activity.category) {
      console.warn('Skipping activity - no category:', activity);
      return;
    }

    let baseDate = today;
    if (useCreatedAtDate && activity.createdAt) {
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

    let baseDate = today;
    if (useCreatedAtDate && client.createdAt) {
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

    let baseDate = today;
    if (useCreatedAtDate && project.createdAt) {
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

    let baseDate = today;
    if (useCreatedAtDate && task.createdAt) {
      baseDate = new Date(task.createdAt);
    }

    // tasks show as all-day by default (9am-5pm)
    const taskStart = new Date(baseDate);
    taskStart.setHours(9, 0, 0, 0);
    const taskEnd = new Date(baseDate);
    taskEnd.setHours(17, 0, 0, 0);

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

    let baseDate = today;
    if (useCreatedAtDate && session.createdAt) {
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

  console.log('=== Generated Events ===');
  console.log('Total events:', events.length, events);

  return events;
};
