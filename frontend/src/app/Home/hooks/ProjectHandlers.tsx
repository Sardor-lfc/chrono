"use client";

import { EntryFormData } from "../types";
import type { ProjectEntryDTO } from "@/types";
import {
  fetchProjects as apiFetchProjects,
  createProject,
  updateProject,
  deleteProject,
} from "@/lib/api/projects/projectsApi";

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
  const fetchProjects = async () => {
    try {
      const projectsData = await apiFetchProjects();

      const formattedProjects = projectsData.map((project: any) => ({
        id: project.id,
        entryDate: project.entryDate || '',
        startTime: project.startTime || '',
        endTime: project.endTime || '',
        project: project.name || '',
        description: project.description || '',
        createdAt: project.createdAt,
      }));

      setProjectEntries(formattedProjects);
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not load projects. Please try again.' }
      });
    }
  };

  const handleProjectSubmit = async (data: EntryFormData) => {
    try {
      const backendData: Omit<ProjectEntryDTO, 'id' | 'createdAt' | 'updatedAt'> = {
        name: data.project,
        startTime: data.startTime,
        endTime: data.endTime,
        description: data.description,
        budgetHours: 0,
        client: '',
        tasks: [],
        hourlyRate: 0,
        team: '',
        status: 'in-progress',
        lastActivity: '',
        timeSpent: 0,
        budgetUsed: 0,
      };

      if (data.id) {
        await updateProject(data.id as number, backendData);
        await fetchProjects();
        setSuccessModal({
          isOpen: true,
          title: 'Project Entry Updated',
          data: { message: 'Project entry has been updated successfully' },
        });
      } else {
        await createProject(backendData);
        await fetchProjects();
        setSuccessModal({
          isOpen: true,
          title: 'Project Entry Added',
          data: { message: 'Project entry has been added successfully' },
        });
      }

      setShowProjectForm(false);
      setEditingProject(null);
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save project. Please try again.' }
      });
    }
  };

  const handleEditProject = (project: EntryFormData) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  const handleDeleteProject = async (projectId: number) => {
    try {
      await deleteProject(projectId);
      await fetchProjects();
      setSuccessModal({
        isOpen: true,
        title: 'Project Entry Deleted',
        data: { message: 'Project entry has been removed' },
      });
    } catch (err) {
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
