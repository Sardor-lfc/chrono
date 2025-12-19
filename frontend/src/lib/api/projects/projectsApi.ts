// 
// PROJECTS PAGE API FUNCTIONS
// 

import { ProjectEntryDTO } from '../shared/types';
import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry';

// Backend API endpoint for projects
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/projects`;

// 
// FETCH ALL PROJECTS
// 
export async function fetchProjects(): Promise<ProjectEntryDTO[]> {
  return fetchGet<ProjectEntryDTO[]>(`${API_BASE_URL}?paginated=false`);
}

// 
// CREATE NEW PROJECT
// 
export async function createProject(
  projectData: Omit<ProjectEntryDTO, 'id' | 'createdAt' | 'updatedAt'>
): Promise<ProjectEntryDTO> {
  return fetchPost<ProjectEntryDTO>(API_BASE_URL, projectData);
}

// 
// UPDATE EXISTING PROJECT
// 
export async function updateProject(
  id: number,
  projectData: Omit<ProjectEntryDTO, 'id' | 'createdAt' | 'updatedAt'>
): Promise<ProjectEntryDTO> {
  return fetchPut<ProjectEntryDTO>(`${API_BASE_URL}/${id}`, projectData);
}

// 
// DELETE PROJECT
// 
export async function deleteProject(id: number): Promise<void> {
  await fetchDelete(`${API_BASE_URL}/${id}`);
}

// 
// GET PROJECT BY ID
// 
export async function getProjectById(id: number): Promise<ProjectEntryDTO> {
  return fetchGet<ProjectEntryDTO>(`${API_BASE_URL}/${id}`);
}
