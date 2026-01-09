// milestone API client

import type { Milestone, CreateMilestoneRequest, UpdateMilestoneRequest, MilestoneStats } from '@/types';
import { fetchGet, fetchPost, fetchPut, fetchDelete, fetchWithRetry } from '../fetchWithRetry';

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/milestones`;

export async function fetchAllMilestones(): Promise<Milestone[]> {
  return fetchGet<Milestone[]>(API_BASE_URL);
}

export async function fetchMilestonesByProject(projectId: number): Promise<Milestone[]> {
  return fetchGet<Milestone[]>(`${API_BASE_URL}/project/${projectId}`);
}

export async function fetchMilestoneById(id: number): Promise<Milestone> {
  return fetchGet<Milestone>(`${API_BASE_URL}/${id}`);
}

export async function createMilestone(data: CreateMilestoneRequest): Promise<Milestone> {
  return fetchPost<Milestone>(API_BASE_URL, data);
}

export async function updateMilestone(id: number, data: UpdateMilestoneRequest): Promise<Milestone> {
  return fetchPut<Milestone>(`${API_BASE_URL}/${id}`, data);
}

export async function deleteMilestone(id: number): Promise<void> {
  await fetchDelete(`${API_BASE_URL}/${id}`);
}

export async function completeMilestone(id: number): Promise<Milestone> {
  return fetchWithRetry<Milestone>(`${API_BASE_URL}/${id}/complete`, { method: 'PATCH' });
}

export async function reopenMilestone(id: number): Promise<Milestone> {
  return fetchWithRetry<Milestone>(`${API_BASE_URL}/${id}/reopen`, { method: 'PATCH' });
}

export async function fetchUpcomingMilestones(days = 7): Promise<Milestone[]> {
  return fetchGet<Milestone[]>(`${API_BASE_URL}/upcoming?days=${days}`);
}

export async function fetchOverdueMilestones(): Promise<Milestone[]> {
  return fetchGet<Milestone[]>(`${API_BASE_URL}/overdue`);
}

export async function fetchProjectMilestoneStats(projectId: number): Promise<MilestoneStats> {
  return fetchGet<MilestoneStats>(`${API_BASE_URL}/project/${projectId}/stats`);
}

export function getMilestonesKey(projectId?: number): string {
  return projectId ? `${API_BASE_URL}/project/${projectId}` : API_BASE_URL;
}
