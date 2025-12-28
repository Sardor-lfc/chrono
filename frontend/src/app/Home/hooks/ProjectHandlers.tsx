"use client";

import { EntryFormData } from "../types";

export function useProjectHandlers(
  setProjectEntries: React.Dispatch<React.SetStateAction<EntryFormData[]>>,
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>,
  setShowProjectForm: React.Dispatch<React.SetStateAction<boolean>>,
  setEditingProject: React.Dispatch<React.SetStateAction<EntryFormData | null>>
) {

  // loads all projects from backend
  const fetchProjects = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects?paginated=false`);

      if (!response.ok) {
        throw new Error(`Failed to fetch projects: ${response.status}`);
      }

      const projectsData = await response.json();
      console.log('=== RAW PROJECTS FROM BACKEND ===', projectsData);

      if (!Array.isArray(projectsData)) {
        console.warn('Projects response is not an array:', projectsData);
        setProjectEntries([]);
        return;
      }

      // map backend fields to frontend form fields
      const formattedProjects = projectsData.map((project: any) => ({
        id: project.id,
        entryDate: project.entryDate || '',
        startTime: project.startTime || '',
        endTime: project.endTime || '',
        project: project.name || '', // backend uses 'name', frontend uses 'project'
        description: project.description || '',
        createdAt: project.createdAt,
      }));

      console.log('=== FORMATTED PROJECTS ===', formattedProjects);
      setProjectEntries(formattedProjects);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not load projects. Please try again.' }
      });
    }
  };

  // creates or updates a project entry
  const handleProjectSubmit = async (data: EntryFormData) => {
    try {
      // map frontend fields to what backend expects
      const backendData = {
        name: data.project, // backend expects 'name', not 'project'
        startTime: data.startTime,
        endTime: data.endTime,
        description: data.description,
        // backend also expects these - provide defaults
        budgetHours: 0,
        client: '',
        tasks: [],
        hourlyRate: 0,
        team: '',
        status: 'active',
      };

      if (data.id) {
        // updating existing project
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (!response.ok) {
          throw new Error(`Failed to update project: ${response.status}`);
        }

        await fetchProjects();
        setSuccessModal({
          isOpen: true,
          title: 'Project Entry Updated',
          data: { message: 'Project entry has been updated successfully' },
        });
      } else {
        // creating new project
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (!response.ok) {
          throw new Error(`Failed to create project: ${response.status}`);
        }

        await fetchProjects();
        setSuccessModal({
          isOpen: true,
          title: 'Project Entry Added',
          data: { message: 'Project entry has been added successfully' },
        });
      }

      setShowProjectForm(false);
      setEditingProject(null);
    } catch (error) {
      console.error('Error submitting project:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save project. Please try again.' }
      });
    }
  };

  // opens form with project data for editing
  const handleEditProject = (project: EntryFormData) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  // removes a project
  const handleDeleteProject = async (projectId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects/${projectId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete project: ${response.status}`);
      }

      await fetchProjects();
      setSuccessModal({
        isOpen: true,
        title: 'Project Entry Deleted',
        data: { message: 'Project entry has been removed' },
      });
    } catch (error) {
      console.error('Error deleting project:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not delete project. Please try again.' }
      });
    }
  };

  return {
    handleProjectSubmit,
    handleEditProject,
    handleDeleteProject,
    fetchProjects,
  };
}
