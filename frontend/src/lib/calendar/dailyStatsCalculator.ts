import { ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from "@/types/calendar-types";
import { calculateDuration } from "./timeHelpers";

export const calculateDailyStats = (
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
) => {
  const customCategories: { [key: string]: number } = {};
  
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

  activities.forEach((activity) => {
    if (!activity.startTime || !activity.endTime || !activity.category) {
      return;
    }
    
    const duration = calculateDuration(activity.startTime, activity.endTime);
    const categoryKey = `Activity: ${activity.category}`;
    
    categoryStats[activity.category] = (categoryStats[activity.category] || 0) + duration;
    customCategories[categoryKey] = (customCategories[categoryKey] || 0) + duration;
    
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

  clientEntries.forEach((client) => {
    if (!client.startTime || !client.endTime || !client.client) {
      return;
    }
    
    const duration = calculateDuration(client.startTime, client.endTime);
    const categoryKey = `Client: ${client.client}`;
    
    clientStats[client.client] = (clientStats[client.client] || 0) + duration;
    customCategories[categoryKey] = (customCategories[categoryKey] || 0) + duration;
    totalMinutes.work += duration;
  });

  projectEntries.forEach((project) => {
    if (!project.startTime || !project.endTime || !project.project) {
      return;
    }
    
    const duration = calculateDuration(project.startTime, project.endTime);
    const categoryKey = `Project: ${project.project}`;
    
    projectStats[project.project] = (projectStats[project.project] || 0) + duration;
    customCategories[categoryKey] = (customCategories[categoryKey] || 0) + duration;
    totalMinutes.focus += duration;
  });

  taskEntries.forEach((task) => {
    if (!task.startTime || !task.endTime || !task.taskName) {
      return;
    }

    const duration = calculateDuration(task.startTime, task.endTime);
    const categoryKey = `Task: ${task.taskName}`;

    taskStats[task.taskName] = (taskStats[task.taskName] || 0) + duration;
    customCategories[categoryKey] = (customCategories[categoryKey] || 0) + duration;
    totalMinutes.work += duration;
  });

  sessions.forEach((session) => {
    if (!session.startTime || !session.endTime || !session.type) {
      return;
    }
    
    const duration = calculateDuration(session.startTime, session.endTime);
    const categoryKey = `Session: ${session.type}`;
    
    customCategories[categoryKey] = (customCategories[categoryKey] || 0) + duration;
    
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
    categoryStats,
    customCategories
  };
}; 