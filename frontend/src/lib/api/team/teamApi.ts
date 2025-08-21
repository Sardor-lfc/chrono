// =================================
// TEAM DASHBOARD PAGE API FUNCTIONS
// =================================
// This file contains all API functions used in the Team Dashboard page
// Import this file in: src/app/TeamDashboard/

import { TeamMemberDTO } from '../shared/types';

// Backend API endpoint for team members
const TEAM_MEMBERS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/team-members`;

// -------------------------
// FETCH ALL TEAM MEMBERS
// -------------------------
// Used to display all team members in the Team Dashboard
export async function fetchTeamMembers(): Promise<TeamMemberDTO[]> {
  try {
    const response = await fetch(TEAM_MEMBERS_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching team members:', error);
    throw error;
  }
}

// -------------------------
// CREATE NEW TEAM MEMBER
// -------------------------
// Used when adding a new team member through the AddTeamMemberForm
export async function createTeamMember(memberData: Omit<TeamMemberDTO, 'id' | 'dateAdded' | 'status' | 'currentTask' | 'hoursToday' | 'workload' | 'lastSeen' | 'avatar'>): Promise<TeamMemberDTO> {
  try {
    const response = await fetch(TEAM_MEMBERS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(memberData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating team member:', error);
    throw error;
  }
}

// -------------------------
// UPDATE EXISTING TEAM MEMBER
// -------------------------
// Used when editing a team member through the EditTeamMemberForm
export async function updateTeamMember(id: number, memberData: Omit<TeamMemberDTO, 'id'>): Promise<TeamMemberDTO> {
  try {
    const response = await fetch(`${TEAM_MEMBERS_API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(memberData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error updating team member:', error);
    throw error;
  }
}

// -------------------------
// DELETE TEAM MEMBER
// -------------------------
// Used when removing a team member through the DeleteConfirmationDialog
export async function deleteTeamMember(id: number): Promise<void> {
  try {
    const response = await fetch(`${TEAM_MEMBERS_API_URL}/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error deleting team member:', error);
    throw error;
  }
} 