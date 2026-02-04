import type { ActivityDTO, ClientEntryDTO, ProjectEntryDTO, TaskEntryDTO, SessionDTO } from '@/types';
import { fetchGet, fetchPost, fetchPut } from '../fetchWithRetry';

const ACTIVITIES_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/activities`;
const CLIENTS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/clients`;
const PROJECTS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/projects`;
const TASKS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/tasks`;
const SESSIONS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/sessions`;

export async function fetchCalendarData() {
  const [activities, clients, projects, tasks, sessions] = await Promise.all([
    fetchActivities(),
    fetchClients(),
    fetchProjects(),
    fetchTasks(),
    fetchSessions()
  ]);

  return { activities, clients, projects, tasks, sessions };
}

export async function fetchActivities(): Promise<ActivityDTO[]> {
  return fetchGet<ActivityDTO[]>(ACTIVITIES_API_URL);
}

export async function fetchClients(): Promise<ClientEntryDTO[]> {
  return fetchGet<ClientEntryDTO[]>(`${CLIENTS_API_URL}?paginated=false`);
}

export async function fetchProjects(): Promise<ProjectEntryDTO[]> {
  return fetchGet<ProjectEntryDTO[]>(`${PROJECTS_API_URL}?paginated=false`);
}

export async function fetchTasks(): Promise<TaskEntryDTO[]> {
  return fetchGet<TaskEntryDTO[]>(TASKS_API_URL);
}

export async function fetchSessions(): Promise<SessionDTO[]> {
  return fetchGet<SessionDTO[]>(SESSIONS_API_URL);
}

export async function createActivity(activityData: Omit<ActivityDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<ActivityDTO> {
  return fetchPost<ActivityDTO>(ACTIVITIES_API_URL, activityData);
}

export async function createClientEntry(clientData: Omit<ClientEntryDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<ClientEntryDTO> {
  return fetchPost<ClientEntryDTO>(CLIENTS_API_URL, clientData);
}

export async function createProjectEntry(projectData: Omit<ProjectEntryDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProjectEntryDTO> {
  return fetchPost<ProjectEntryDTO>(PROJECTS_API_URL, projectData);
}

export async function createTaskEntry(taskData: Omit<TaskEntryDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<TaskEntryDTO> {
  return fetchPost<TaskEntryDTO>(TASKS_API_URL, taskData);
}

export async function createSession(sessionData: Omit<SessionDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<SessionDTO> {
  return fetchPost<SessionDTO>(SESSIONS_API_URL, sessionData);
}

export async function updateActivity(id: string | number, activityData: ActivityDTO): Promise<ActivityDTO> {
  return fetchPut<ActivityDTO>(`${ACTIVITIES_API_URL}/${id}`, activityData);
}

export async function updateTask(id: string | number, taskData: TaskEntryDTO): Promise<TaskEntryDTO> {
  return fetchPut<TaskEntryDTO>(`${TASKS_API_URL}/${id}`, taskData);
}

export async function updateSession(id: string | number, sessionData: SessionDTO): Promise<SessionDTO> {
  return fetchPut<SessionDTO>(`${SESSIONS_API_URL}/${id}`, sessionData);
}

export async function updateProject(id: string | number, projectData: ProjectEntryDTO): Promise<ProjectEntryDTO> {
  return fetchPut<ProjectEntryDTO>(`${PROJECTS_API_URL}/${id}`, projectData);
}

export async function updateClient(id: string | number, clientData: ClientEntryDTO): Promise<ClientEntryDTO> {
  return fetchPut<ClientEntryDTO>(`${CLIENTS_API_URL}/${id}`, clientData);
}
