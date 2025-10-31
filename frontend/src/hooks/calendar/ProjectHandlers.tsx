"use client";

import { EntryFormData } from "@/types/calendar-types";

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
  
  // Function to fetch projects from backend
  const fetchProjects = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects?paginated=false`);
      if (response.ok) {
        const projectsData = await response.json();
        // Ensure projectsData is an array
        if (Array.isArray(projectsData)) {
          setProjectEntries(projectsData);
        } else {
          console.warn('Projects response is not an array:', projectsData);
          setProjectEntries([]);
        }
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };
  
  const handleProjectSubmit = async (data: EntryFormData) => {
    try {
      console.log('Project submission started:', data);
      
      if (data.id) {
        // Update existing project
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          // Refresh data from backend after successful update
          await fetchProjects();
          setSuccessModal({
            isOpen: true,
            title: 'Project Entry Updated Successfully',
            data: { message: 'Project entry has been updated successfully' },
          });
        }
      } else {
        // Create new project
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          // Refresh data from backend after successful creation
          await fetchProjects();
          setSuccessModal({
            isOpen: true,
            title: 'Project Entry Added Successfully',
            data: { message: 'Project entry has been added successfully' },
          });
        }
      }
      
      setShowProjectForm(false);
      setEditingProject(null);
    } catch (error) {
      console.error('Error submitting project:', error);
    }
  };

  const handleEditProject = (project: EntryFormData) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  const handleDeleteProject = async (projectId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects/${projectId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Refresh data from backend after successful deletion
        await fetchProjects();
        setSuccessModal({
          isOpen: true,
          title: 'Project Entry Deleted Successfully',
          data: { message: 'Project entry has been removed from your calendar' },
        });
      }
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  return {
    handleProjectSubmit,
    handleEditProject,
    handleDeleteProject,
    fetchProjects, // Export for initial data loading
  };
}