// =================================
// PROJECTS PAGE API FUNCTIONS
// =================================
// This file contains all API functions used in the Projects page
// Import this file in: src/app/Projects/

import { ProjectEntryDTO } from '../shared/types';

// Backend API endpoint for projects
const PROJECTS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/projects`;

// -------------------------
// FETCH ALL PROJECTS
// -------------------------
// Used to display all projects in the Projects page table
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

// -------------------------
// CREATE NEW PROJECT
// -------------------------
// Used when adding a new project through the ProjectForm
export async function createProject(projectData: Omit<ProjectEntryDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProjectEntryDTO> {
  try {
    const response = await fetch(PROJECTS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating project:', error);
    throw error;
  }
}

// -------------------------
// UPDATE EXISTING PROJECT
// -------------------------
// Used when editing a project through the ProjectForm
export async function updateProject(id: number, projectData: Omit<ProjectEntryDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProjectEntryDTO> {
  try {
    const response = await fetch(`${PROJECTS_API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error updating project:', error);
    throw error;
  }
}

// -------------------------
// DELETE PROJECT
// -------------------------
// Used when removing a project through the ConfirmDialog
export async function deleteProject(id: number): Promise<void> {
  try {
    const response = await fetch(`${PROJECTS_API_URL}/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error deleting project:', error);
    throw error;
  }
}

// -------------------------
// GET PROJECT BY ID
// -------------------------
// Used to fetch a single project for detailed view
export async function getProjectById(id: number): Promise<ProjectEntryDTO> {
  try {
    const response = await fetch(`${PROJECTS_API_URL}/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching project:', error);
    throw error;
  }
} 