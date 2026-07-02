import { ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from '@/app/Home/types';
import type { ActivityDTO, ClientEntryDTO, ProjectEntryDTO, TaskEntryDTO } from '@/types';

// some endpoints return paginated { content: [...] } objects, others return plain arrays
function toArray(val: any): any[] {
  if (Array.isArray(val)) return val;
  if (val && Array.isArray(val.content)) return val.content;
  return [];
}

export function mapBackendDataToCalendarFormat(data: any) {
  const activities: (ActivityFormData & { createdAt?: string })[] = toArray(data.activities).map((activity: ActivityDTO) => ({
    id: activity.id,
    entryDate: activity.entryDate || '',
    startTime: activity.startTime || '',
    endTime: activity.endTime || '',
    category: activity.category || 'Uncategorized',
    createdAt: activity.createdAt,
  }));

  const clients: (ClientEntryFormData & { createdAt?: string })[] = toArray(data.clients).map((client: ClientEntryDTO) => ({
    id: client.id,
    entryDate: client.entryDate || '',
    startTime: client.startTime || '',
    endTime: client.endTime || '',
    client: client.clientName || '',
    description: client.description || '',
    createdAt: client.createdAt,
  }));

  // projects dont have startTime/endTime in the API, so we skip them for time calculations
  // they're used for other purposes like project lists
  const projects: (EntryFormData & { createdAt?: string })[] = toArray(data.projects).map((project: ProjectEntryDTO) => ({
    id: project.id,
    entryDate: '',
    startTime: '', // projects dont track time directly
    endTime: '',
    project: project.name || '',
    description: '',
    createdAt: project.createdAt,
  }));

  const tasks: (TaskEntryFormData & { createdAt?: string })[] = toArray(data.tasks).map((task: TaskEntryDTO) => ({
    id: task.id,
    entryDate: task.entryDate || '',
    startTime: task.startTime || '',
    endTime: task.endTime || '',
    taskName: task.taskName || '',
    hoursToSpend: task.hoursToSpend || 0,
    budgetHours: task.budgetHours || 0,
    project: task.project || '',
    team: task.team || '',
    status: task.status || '',
    description: task.description || '',
    createdAt: task.createdAt,
  }));

  const sessions: (SessionFormData & { createdAt?: string })[] = toArray(data.sessions).map((session: any) => ({
    id: session.id,
    entryDate: session.entryDate || '',
    startTime: session.startTime || '',
    endTime: session.endTime || '',
    type: session.type || 'Work',
    createdAt: session.createdAt,
  }));

  return { activities, clients, projects, tasks, sessions };
} 