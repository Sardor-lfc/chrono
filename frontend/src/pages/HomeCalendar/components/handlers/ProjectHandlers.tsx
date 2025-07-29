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
  
  const handleProjectSubmit = async (data: EntryFormData) => {
    try {
      console.log('Project submission started:', data);
      
      if (data.id) {
        // Update existing project
        const response = await fetch(`http://localhost:8080/api/projects/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const updatedProject = await response.json();
          setProjectEntries(prev => prev.map(project => 
            project.id === data.id ? updatedProject : project
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Project Entry Updated Successfully',
            data: updatedProject,
          });
        }
      } else {
        // Create new project
        const response = await fetch('http://localhost:8080/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const newProject = await response.json();
          setProjectEntries(prev => [...prev, newProject]);
          setSuccessModal({
            isOpen: true,
            title: 'Project Entry Added Successfully',
            data: newProject,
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
      const response = await fetch(`http://localhost:8080/api/projects/${projectId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setProjectEntries(prev => prev.filter(project => project.id !== projectId));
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
  };
} 