// 
// TEAM PAGE API FUNCTIONS
// 

import { TeamMemberDTO } from '../shared/types';
import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry';

// Backend API endpoint for team members
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/team-members`;

// 
// FETCH ALL TEAM MEMBERS
// 
export async function fetchTeamMembers(): Promise<TeamMemberDTO[]> {
  return fetchGet<TeamMemberDTO[]>(`${API_BASE_URL}?paginated=false`);
}

// 
// CREATE NEW TEAM MEMBER
// 
export async function createTeamMember(
  memberData: Omit<TeamMemberDTO, 'id' | 'dateAdded' | 'status' | 'currentTask' | 'hoursToday' | 'workload' | 'lastSeen' | 'avatar'>
): Promise<TeamMemberDTO> {
  return fetchPost<TeamMemberDTO>(API_BASE_URL, memberData);
}

// 
// UPDATE EXISTING TEAM MEMBER
// 
export async function updateTeamMember(id: number, memberData: Omit<TeamMemberDTO, 'id'>): Promise<TeamMemberDTO> {
  return fetchPut<TeamMemberDTO>(`${API_BASE_URL}/${id}`, memberData);
}

// 
// DELETE TEAM MEMBER
// 
export async function deleteTeamMember(id: number): Promise<void> {
  await fetchDelete(`${API_BASE_URL}/${id}`);
}
