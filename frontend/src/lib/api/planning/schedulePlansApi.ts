import { fetchGet, fetchPost, fetchDelete } from '../fetchWithRetry';

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/schedule-plans`;

export interface SchedulePlan {
  id: number;
  description: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateSchedulePlanRequest {
  description: string;
}

export async function getSchedulePlans(): Promise<SchedulePlan[]> {
  return fetchGet<SchedulePlan[]>(API_URL);
}

export async function createSchedulePlan(data: CreateSchedulePlanRequest): Promise<SchedulePlan> {
  return fetchPost<SchedulePlan>(API_URL, data);
}

export async function deleteSchedulePlan(id: number): Promise<void> {
  await fetchDelete(`${API_URL}/${id}`);
}

export function getSchedulePlansKey(): string {
  return API_URL;
}
