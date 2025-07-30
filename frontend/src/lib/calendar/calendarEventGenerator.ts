import { CalendarEvent, ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from "@/types/calendar-types";
import { timeStringToDate } from "./timeHelpers";

export const generateCalendarEvents = (
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
): CalendarEvent[] => {
  const events: CalendarEvent[] = [];
  const today = new Date();

  activities.forEach((activity) => {
    if (!activity.startTime || !activity.endTime || !activity.category) {
      console.warn('Skipping activity with invalid data:', activity);
      return;
    }
    
    events.push({
      title: `${activity.category}\n${activity.startTime} - ${activity.endTime}`,
      start: timeStringToDate(activity.startTime, today),
      end: timeStringToDate(activity.endTime, today),
      resource: { type: 'activity', data: activity }
    });
  });

  clientEntries.forEach((client) => {
    if (!client.startTime || !client.endTime || !client.client) {
      console.warn('Skipping client entry with invalid data:', client);
      return;
    }
    
    events.push({
      title: `${client.client}\n${client.startTime} - ${client.endTime}`,
      start: timeStringToDate(client.startTime, today),
      end: timeStringToDate(client.endTime, today),
      resource: { type: 'client', data: client }
    });
  });

  projectEntries.forEach((project) => {
    if (!project.startTime || !project.endTime || !project.project) {
      console.warn('Skipping project entry with invalid data:', project);
      return;
    }
    
    events.push({
      title: `${project.project}\n${project.startTime} - ${project.endTime}`,
      start: timeStringToDate(project.startTime, today),
      end: timeStringToDate(project.endTime, today),
      resource: { type: 'project', data: project }
    });
  });

  taskEntries.forEach((task) => {
    if (!task.startTime || !task.endTime || !task.task) {
      console.warn('Skipping task entry with invalid data:', task);
      return;
    }
    
    events.push({
      title: `${task.task}\n${task.startTime} - ${task.endTime}`,
      start: timeStringToDate(task.startTime, today),
      end: timeStringToDate(task.endTime, today),
      resource: { type: 'task', data: task }
    });
  });

  sessions.forEach((session) => {
    if (!session.startTime || !session.endTime || !session.type) {
      console.warn('Skipping session entry with invalid data:', session);
      return;
    }
    
    events.push({
      title: `${session.type}\n${session.startTime} - ${session.endTime}`,
      start: timeStringToDate(session.startTime, today),
      end: timeStringToDate(session.endTime, today),
      resource: { type: 'session', data: session }
    });
  });

  return events;
}; 