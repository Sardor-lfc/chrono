const API_BASE_URL = 'http://localhost:8080/api/clients';
const TEAM_MEMBERS_API_URL = 'http://localhost:8080/api/team-members';
const PROJECTS_API_URL = 'http://localhost:8080/api/projects';

export interface ClientEntryDTO {
  id?: number;
  clientName: string;
  maxHours: number;
  hourlyRate: number;
  projects: string; // Comma-separated string
  team: string;
  status?: string;
  startTime: string;
  endTime: string;
  description: string;
}

export interface TeamMemberDTO {
  id?: number;
  firstName: string;
  email: string;
  teamOfWork: string;
  dateAdded?: string;
  status?: string;
  currentTask?: string;
  hoursToday?: number;
  workload?: number;
  lastSeen?: string;
  avatar?: string;
}

export interface ProjectEntryDTO {
  id?: number;
  name: string;
  budgetHours: number;
  client: string;
  tasks: string[];
  hourlyRate: number;
  team: string;
  status: 'in-progress' | 'completed';
  lastActivity: string;
  timeSpent: number;
  budgetUsed: number;
  createdAt?: string;
  updatedAt?: string;
}

// Fetch all clients from Spring Boot API
export async function fetchClients(): Promise<ClientEntryDTO[]> {
  try {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching clients:', error);
    throw error;
  }
}

// Create a new client entry
export async function createClient(clientData: Omit<ClientEntryDTO, 'id'>): Promise<ClientEntryDTO> {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clientData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating client:', error);
    throw error;
  }
}

// Update an existing client entry
export async function updateClient(id: number, clientData: Omit<ClientEntryDTO, 'id'>): Promise<ClientEntryDTO> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clientData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error updating client:', error);
    throw error;
  }
}

// Delete a client entry
export async function deleteClient(id: number): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error deleting client:', error);
    throw error;
  }
}

// Team Member API functions

// Fetch all team members from Spring Boot API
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

// Create a new team member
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

// Update an existing team member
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

// Delete a team member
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

// Project API functions

// Fetch all projects from Spring Boot API
export async function fetchProjects(): Promise<ProjectEntryDTO[]> {
  try {
    const response = await fetch(PROJECTS_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
}

// lib/api.ts
import { getSession } from "next-auth/react";

// Extend the session type to include accessToken
declare module "next-auth" {
  interface Session {
    accessToken?: string;
  }
}

export async function fetchWithAuth(url: string) {
  const session = await getSession();
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
    },
  });
  return res.json();
}
