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

  activities.forEach((activity) => {
    if (!activity.startTime || !activity.endTime || !activity.category) {
      console.warn('Skipping activity with invalid data:', activity);
      return;
    }

    let baseDate = today;
    if (useCreatedAtDate && activity.createdAt) {
      baseDate = new Date(activity.createdAt);
    }

    const timestampInfo = activity.createdAt
      ? `\nSaved: ${new Date(activity.createdAt).toLocaleString()}`
      : '';

    events.push({
      id: activity.id || Math.random(),
      title: `${activity.category}\n${activity.startTime} - ${activity.endTime}${timestampInfo}`,
      start: timeStringToDate(activity.startTime, baseDate),
      end: timeStringToDate(activity.endTime, baseDate),
      resource: {
        type: 'activity',
        data: activity,
        description: activity.category
      }
    });
  });

  clientEntries.forEach((client) => {
    if (!client.startTime || !client.endTime || !client.client) {
      console.warn('Skipping client entry with invalid data:', client);
      return;
    }

    let baseDate = today;
    if (useCreatedAtDate && client.createdAt) {
      baseDate = new Date(client.createdAt);
    }

    const timestampInfo = client.createdAt
      ? `\nSaved: ${new Date(client.createdAt).toLocaleString()}`
      : '';

    events.push({
      id: client.id || Math.random(),
      title: `${client.client}\n${client.startTime} - ${client.endTime}${timestampInfo}`,
      start: timeStringToDate(client.startTime, baseDate),
      end: timeStringToDate(client.endTime, baseDate),
      resource: {
        type: 'client',
        data: client,
        description: client.client
      }
    });
  });

  projectEntries.forEach((project) => {
    if (!project.startTime || !project.endTime || !project.project) {
      console.warn('Skipping project entry with invalid data:', project);
      return;
    }

    let baseDate = today;
    if (useCreatedAtDate && project.createdAt) {
      baseDate = new Date(project.createdAt);
    }

    events.push({
      id: project.id || Math.random(),
      title: `${project.project}\n${project.startTime} - ${project.endTime}`,
      start: timeStringToDate(project.startTime, baseDate),
      end: timeStringToDate(project.endTime, baseDate),
      resource: {
        type: 'project',
        data: project,
        description: project.project
      }
    });
  });

  taskEntries.forEach((task) => {
    if (!task.taskName) {
      console.warn('Skipping task entry with invalid data:', task);
      return;
    }

    let baseDate = today;
    if (useCreatedAtDate && task.createdAt) {
      baseDate = new Date(task.createdAt);
    }

    const timestampInfo = task.createdAt
      ? `\nSaved: ${new Date(task.createdAt).toLocaleString()}`
      : '';

    const taskStart = new Date(baseDate);
    taskStart.setHours(9, 0, 0, 0);
    const taskEnd = new Date(baseDate);
    taskEnd.setHours(17, 0, 0, 0);

    events.push({
      id: task.id || Math.random(),
      title: `${task.taskName}\nTask${timestampInfo}`,
      start: taskStart,
      end: taskEnd,
      resource: {
        type: 'task',
        data: task,
        description: task.taskName
      }
    });
  });

  sessions.forEach((session) => {
    if (!session.startTime || !session.endTime || !session.type) {
      console.warn('Skipping session entry with invalid data:', session);
      return;
    }

    let baseDate = today;
    if (useCreatedAtDate && session.createdAt) {
      baseDate = new Date(session.createdAt);
    }

    events.push({
      id: session.id || Math.random(),
      title: `${session.type}\n${session.startTime} - ${session.endTime}`,
      start: timeStringToDate(session.startTime, baseDate),
      end: timeStringToDate(session.endTime, baseDate),
      resource: {
        type: 'session',
        data: session,
        description: session.type
      }
    });
  });

  return events;
};
