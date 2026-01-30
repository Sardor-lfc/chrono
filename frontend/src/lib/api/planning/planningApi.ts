//
// PLANNING TASKS API FUNCTIONS
// Task breakdown, hierarchy, and dependencies
//

import type {
  PlanningTask,
  CreatePlanningTaskRequest,
  UpdatePlanningTaskRequest,
  ReorderTasksRequest,
} from '@/types';
import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry';

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/planning-tasks`;

//
// GET TASKS BY PROJECT (hierarchical)
//
export async function fetchAllPlanningTasks(params?: {
  status?: string;
  source?: string;
}): Promise<PlanningTask[]> {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.set('status', params.status);
  if (params?.source) searchParams.set('source', params.source);
  const qs = searchParams.toString();
  return fetchGet<PlanningTask[]>(`${API_BASE_URL}${qs ? `?${qs}` : ''}`);
}

export async function fetchPlanningTasks(
  projectId: number,
  flat = false
): Promise<PlanningTask[]> {
  return fetchGet<PlanningTask[]>(
    `${API_BASE_URL}/project/${projectId}?flat=${flat}`
  );
}

//
// GET SINGLE TASK
//
export async function fetchPlanningTask(taskId: number): Promise<PlanningTask> {
  return fetchGet<PlanningTask>(`${API_BASE_URL}/${taskId}`);
}

//
// CREATE TASK
//
export async function createPlanningTask(
  data: CreatePlanningTaskRequest
): Promise<PlanningTask> {
  return fetchPost<PlanningTask>(API_BASE_URL, data);
}

//
// UPDATE TASK
//
export async function updatePlanningTask(
  taskId: number,
  data: UpdatePlanningTaskRequest
): Promise<PlanningTask> {
  return fetchPut<PlanningTask>(`${API_BASE_URL}/${taskId}`, data);
}

//
// DELETE TASK
//
export async function deletePlanningTask(taskId: number): Promise<void> {
  await fetchDelete(`${API_BASE_URL}/${taskId}`);
}

//
// ADD DEPENDENCY
//
export async function addTaskDependency(
  taskId: number,
  dependsOnTaskId: number
): Promise<void> {
  await fetchPost(`${API_BASE_URL}/${taskId}/dependencies/${dependsOnTaskId}`, {});
}

//
// REMOVE DEPENDENCY
//
export async function removeTaskDependency(
  taskId: number,
  dependsOnTaskId: number
): Promise<void> {
  await fetchDelete(`${API_BASE_URL}/${taskId}/dependencies/${dependsOnTaskId}`);
}

//
// REORDER TASKS
//
export async function reorderPlanningTasks(
  data: ReorderTasksRequest
): Promise<void> {
  await fetchPost(`${API_BASE_URL}/reorder`, data);
}

//
// LOG TIME TO TASK
//
export async function logTimeToTask(
  taskId: number,
  hours: number
): Promise<PlanningTask> {
  return fetchPost<PlanningTask>(`${API_BASE_URL}/${taskId}/log-time`, { hours });
}

//
// SWR KEY for planning tasks
//
export function getPlanningTasksKey(projectId: number, flat = false): string {
  return `${API_BASE_URL}/project/${projectId}?flat=${flat}`;
}
