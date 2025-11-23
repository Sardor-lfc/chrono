import { ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from '@/types/calendar-types';
import { ActivityDTO, ClientEntryDTO, ProjectEntryDTO, TaskEntryDTO } from '@/lib/api/shared/types';

// converts backend response objects to our frontend calendar types
export function mapBackendDataToCalendarFormat(data: any) {
  const activities: ActivityFormData[] = data.activities.map((activity: ActivityDTO) => ({
    id: activity.id,
    startTime: activity.startTime,
    endTime: activity.endTime,
    category: activity.category,
  }));

  const clients: ClientEntryFormData[] = data.clients.map((client: ClientEntryDTO) => ({
    id: client.id,
    startTime: client.startTime,
    endTime: client.endTime,
    client: client.clientName,
    description: client.description,
  }));

  const projects: EntryFormData[] = data.projects.map((project: ProjectEntryDTO) => ({
    id: project.id,
    startTime: '',
    endTime: '',
    project: project.name,
    description: '',
  }));

  const tasks: TaskEntryFormData[] = data.tasks.map((task: TaskEntryDTO) => ({
    id: task.id,
    startTime: task.startTime || '',
    endTime: task.endTime || '',
    taskName: task.taskName,
    hoursToSpend: task.hoursToSpend || 0,
    budgetHours: task.budgetHours || 0,
    project: task.project || '',
    team: task.team || '',
    status: task.status || '',
    description: task.description || '',
  }));

  const sessions: SessionFormData[] = data.sessions.map((session: any) => ({
    id: session.id,
    startTime: session.startTime,
    endTime: session.endTime,
    type: session.type,
  }));

  return { activities, clients, projects, tasks, sessions };
} 