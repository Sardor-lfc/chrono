import { CalendarEvent, ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from "@/types/calendar-types";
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
    
    // Determine the base date for this event - always use createdAt if available
    let baseDate = today;
    if (useCreatedAtDate && activity.createdAt) {
      baseDate = new Date(activity.createdAt);
    }
    
    // Add timestamp information if available
    const timestampInfo = activity.createdAt ? 
      `\nSaved: ${new Date(activity.createdAt).toLocaleString()}` : '';
    
    events.push({
      title: `${activity.category}\n${activity.startTime} - ${activity.endTime}${timestampInfo}`,
      start: timeStringToDate(activity.startTime, baseDate),
      end: timeStringToDate(activity.endTime, baseDate),
      resource: { type: 'activity', data: activity }
    });
  });

  clientEntries.forEach((client) => {
    if (!client.startTime || !client.endTime || !client.client) {
      console.warn('Skipping client entry with invalid data:', client);
      return;
    }
    
    // Determine the base date for this event - always use createdAt if available
    let baseDate = today;
    if (useCreatedAtDate && client.createdAt) {
      baseDate = new Date(client.createdAt);
    }
    
    // Add timestamp information if available
    const timestampInfo = client.createdAt ? 
      `\nSaved: ${new Date(client.createdAt).toLocaleString()}` : '';
    
    events.push({
      title: `${client.client}\n${client.startTime} - ${client.endTime}${timestampInfo}`,
      start: timeStringToDate(client.startTime, baseDate),
      end: timeStringToDate(client.endTime, baseDate),
      resource: { type: 'client', data: client }
    });
  });

  projectEntries.forEach((project) => {
    if (!project.startTime || !project.endTime || !project.project) {
      console.warn('Skipping project entry with invalid data:', project);
      return;
    }
    
    // Determine the base date for this event - always use createdAt if available
    let baseDate = today;
    if (useCreatedAtDate && project.createdAt) {
      baseDate = new Date(project.createdAt);
    }
    
    events.push({
      title: `${project.project}\n${project.startTime} - ${project.endTime}`,
      start: timeStringToDate(project.startTime, baseDate),
      end: timeStringToDate(project.endTime, baseDate),
      resource: { type: 'project', data: project }
    });
  });

  taskEntries.forEach((task) => {
    // Skip tasks that don't have time information since backend TaskEntry doesn't have startTime/endTime
    if (!task.taskName) {
      console.warn('Skipping task entry with invalid data:', task);
      return;
    }
    
    // For tasks, we'll use the createdAt date as the base date if available
    let baseDate = today;
    if (useCreatedAtDate && task.createdAt) {
      baseDate = new Date(task.createdAt);
    }
    
    // Add timestamp information if available
    const timestampInfo = task.createdAt ? 
      `\nSaved: ${new Date(task.createdAt).toLocaleString()}` : '';
    
    // For tasks without time info, create a full-day event
    const taskStart = new Date(baseDate);
    taskStart.setHours(9, 0, 0, 0); // 9 AM
    const taskEnd = new Date(baseDate);
    taskEnd.setHours(17, 0, 0, 0); // 5 PM
    
    events.push({
      title: `${task.taskName}\nTask${timestampInfo}`,
      start: taskStart,
      end: taskEnd,
      resource: { type: 'task', data: task }
    });
  });

  sessions.forEach((session) => {
    if (!session.startTime || !session.endTime || !session.type) {
      console.warn('Skipping session entry with invalid data:', session);
      return;
    }
    
    // Determine the base date for this event - always use createdAt if available
    let baseDate = today;
    if (useCreatedAtDate && session.createdAt) {
      baseDate = new Date(session.createdAt);
    }
    
    events.push({
      title: `${session.type}\n${session.startTime} - ${session.endTime}`,
      start: timeStringToDate(session.startTime, baseDate),
      end: timeStringToDate(session.endTime, baseDate),
      resource: { type: 'session', data: session }
    });
  });

  return events;
}; 