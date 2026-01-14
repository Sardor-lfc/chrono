import { fetchGet, fetchPost, fetchPut, fetchPatch, fetchDelete } from '../fetchWithRetry';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export interface TaskApiResponse {
  id: number;
  taskName: string;
  hoursToSpend: number;
  budgetHours: number;
  project: string;
  team: string;
  status: string;
  description?: string;
  entryDate?: string;
  startTime?: string;
  endTime?: string;
  createdAt?: string;
}

export interface TaskFormData {
  taskName: string;
  hoursToSpend: number;
  budgetHours: number;
  project: string;
  team: string;
  description?: string;
}

export async function fetchTasks(): Promise<TaskApiResponse[]> {
  return fetchGet<TaskApiResponse[]>(`${API_BASE}/api/tasks`);
}

export async function createTask(data: TaskFormData): Promise<TaskApiResponse> {
  return fetchPost<TaskApiResponse>(`${API_BASE}/api/tasks`, {
    ...data,
    status: 'In Progress',
  });
}

export async function updateTask(
  taskId: number | string,
  data: TaskFormData,
  status: string
): Promise<TaskApiResponse> {
  return fetchPut<TaskApiResponse>(`${API_BASE}/api/tasks/${taskId}`, {
    ...data,
    status,
  });
}

export async function updateTaskStatus(
  taskId: number | string,
  status: string
): Promise<void> {
  await fetchPatch<void>(`${API_BASE}/api/tasks/${taskId}/status?status=${status}`, {});
}

export async function deleteTask(taskId: number | string): Promise<void> {
  await fetchDelete<void>(`${API_BASE}/api/tasks/${taskId}`);
}

export async function fetchProjectNames(): Promise<string[]> {
  try {
    const data = await fetchGet<{ name: string }[]>(`${API_BASE}/api/projects?paginated=false`);
    return data.map(p => p.name);
  } catch {
    return [];
  }
}
