import { format } from "date-fns";
import { ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from "@/types/calendar-types";
import { timeStringToDate, calculateDuration } from "./timeHelpers";

export const calculateWeeklyData = (
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
) => {
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  
  const labels: string[] = [];
  const workTime: number[] = [];
  const freeTime: number[] = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    
    const dayLabel = format(date, 'EEE');
    labels.push(dayLabel);
    
    let dayWorkMinutes = 0;
    
    activities.forEach((activity) => {
      if (!activity.startTime || !activity.endTime) return;
      
      const activityDate = timeStringToDate(activity.startTime, date);
      if (activityDate.toDateString() === date.toDateString()) {
        const duration = calculateDuration(activity.startTime, activity.endTime);
        dayWorkMinutes += duration;
      }
    });
    
    clientEntries.forEach((client) => {
      if (!client.startTime || !client.endTime) return;
      
      const clientDate = timeStringToDate(client.startTime, date);
      if (clientDate.toDateString() === date.toDateString()) {
        const duration = calculateDuration(client.startTime, client.endTime);
        dayWorkMinutes += duration;
      }
    });
    
    projectEntries.forEach((project) => {
      if (!project.startTime || !project.endTime) return;
      
      const projectDate = timeStringToDate(project.startTime, date);
      if (projectDate.toDateString() === date.toDateString()) {
        const duration = calculateDuration(project.startTime, project.endTime);
        dayWorkMinutes += duration;
      }
    });
    
    taskEntries.forEach((task) => {
      if (!task.startTime || !task.endTime) return;
      
      const taskDate = timeStringToDate(task.startTime, date);
      if (taskDate.toDateString() === date.toDateString()) {
        const duration = calculateDuration(task.startTime, task.endTime);
        dayWorkMinutes += duration;
      }
    });
    
    sessions.forEach((session) => {
      if (!session.startTime || !session.endTime) return;
      
      const sessionDate = timeStringToDate(session.startTime, date);
      if (sessionDate.toDateString() === date.toDateString()) {
        const duration = calculateDuration(session.startTime, session.endTime);
        
        if (session.type !== 'Break') {
          dayWorkMinutes += duration;
        }
      }
    });
    
    const workHours = dayWorkMinutes / 60;
    const freeHours = 24 - workHours;
    
    workTime.push(workHours);
    freeTime.push(freeHours);
  }
  
  return {
    labels,
    workTime,
    freeTime
  };
}; 