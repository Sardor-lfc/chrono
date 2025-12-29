'use client';

import { useState, useEffect, useCallback } from 'react';
import { ProjectEntry, CreateProjectData } from '@/types/ProjectEntry';
import { projectApi, formatters, PROJECT_CONSTANTS } from '../utils/projectUtils';

// Hook return type for better code completion
interface UseProjectsReturn {
  projects: ProjectEntry[];
  filteredProjects: ProjectEntry[];
  clients: string[];
  loading: boolean;
  error: string | null;
  statusFilter: string;
  clientFilter: string;
  setStatusFilter: (filter: string) => void;
  setClientFilter: (filter: string) => void;
  isAddDialogOpen: boolean;
  isEditDialogOpen: boolean;
  setIsAddDialogOpen: (open: boolean) => void;
  setIsEditDialogOpen: (open: boolean) => void;
  formData: CreateProjectData;
  editingProject: ProjectEntry | null;
  taskInput: string;
  setFormData: (data: CreateProjectData) => void;
  setEditingProject: (project: ProjectEntry | null) => void;
  setTaskInput: (input: string) => void;
  handleCreateProject: (e: React.FormEvent) => Promise<void>;
  handleEditProject: (e: React.FormEvent) => Promise<void>;
  handleDeleteProject: (id: number) => void;
  handleStatusToggle: (project: ProjectEntry) => Promise<void>;
  openEditDialog: (project: ProjectEntry) => void;
  resetForm: () => void;
  addTask: () => void;
  removeTask: (task: string) => void;
  formatCurrency: (amount: number) => string;
  formatDate: (dateString: string) => string;
  isConfirmDialogOpen: boolean;
  setIsConfirmDialogOpen: (open: boolean) => void;
  confirmDeleteProject: () => Promise<void>;
  projectToDelete: number | null;
}

// Custom hook that handles all project-related state and operations
export const useProjects = (): UseProjectsReturn => {
  // Project data
  const [projects, setProjects] = useState<ProjectEntry[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<ProjectEntry[]>([]);
  const [clients, setClients] = useState<string[]>([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [clientFilter, setClientFilter] = useState<string>('all');

  // Dialog states
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

  // Form states
  const [editingProject, setEditingProject] = useState<ProjectEntry | null>(null);
  const [formData, setFormData] = useState<CreateProjectData>(PROJECT_CONSTANTS.DEFAULT_PROJECT);
  const [taskInput, setTaskInput] = useState('');
  const [projectToDelete, setProjectToDelete] = useState<number | null>(null);

  // Loads all projects from the API
  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projectApi.getProjects();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  }, []);

  // Loads client list for the filter dropdown
  const fetchClients = useCallback(async () => {
    try {
      const data = await projectApi.getClients();
      setClients(data);
    } catch (err) {
      console.error('Failed to fetch clients:', err);
    }
  }, []);

  // Applies status and client filters to the project list
  const applyFilters = useCallback(() => {
    let filtered = [...projects];

    // Filter by status if not "all"
    if (statusFilter !== 'all') {
      filtered = filtered.filter(
        (project) => project.status?.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Filter by client if not "all"
    if (clientFilter !== 'all') {
      filtered = filtered.filter((project) => project.client === clientFilter);
    }

    setFilteredProjects(filtered);
  }, [projects, statusFilter, clientFilter]);

  // Resets the form to default values
  const resetForm = useCallback(() => {
    setFormData(PROJECT_CONSTANTS.DEFAULT_PROJECT);
    setTaskInput('');
  }, []);

  // Creates a new project
  const handleCreateProject = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        const newProject = await projectApi.createProject(formData);
        setProjects((prev) => [...prev, newProject]);
        setIsAddDialogOpen(false);
        resetForm();
        fetchClients(); // refresh client list in case new client was added
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create project');
      }
    },
    [formData, fetchClients, resetForm]
  );

  // Updates an existing project
  const handleEditProject = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!editingProject) return;

      try {
        const updatedData = { ...editingProject, ...formData };
        const updatedProject = await projectApi.updateProject(editingProject.id!, updatedData);
        setProjects((prev) =>
          prev.map((p) => (p.id === editingProject.id ? updatedProject : p))
        );
        setIsEditDialogOpen(false);
        setEditingProject(null);
        resetForm();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update project');
      }
    },
    [editingProject, formData, resetForm]
  );

  // Opens delete confirmation dialog
  const handleDeleteProject = useCallback((id: number) => {
    setProjectToDelete(id);
    setIsConfirmDialogOpen(true);
  }, []);

  // Actually deletes the project after user confirms
  const confirmDeleteProject = useCallback(async () => {
    if (!projectToDelete) return;

    try {
      await projectApi.deleteProject(projectToDelete);
      setProjects((prev) => prev.filter((p) => p.id !== projectToDelete));
      setIsConfirmDialogOpen(false);
      setProjectToDelete(null);
      fetchClients(); // refresh client list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
    }
  }, [projectToDelete, fetchClients]);

  // Toggles project status between "in-progress" and "completed"
  const handleStatusToggle = useCallback(async (project: ProjectEntry) => {
    const newStatus = project.status === 'in-progress' ? 'completed' : 'in-progress';

    try {
      const updatedProject = await projectApi.updateProject(project.id!, {
        ...project,
        status: newStatus,
      });
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? updatedProject : p))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  }, []);

  // Opens the edit dialog and fills form with project data
  const openEditDialog = useCallback((project: ProjectEntry) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      budgetHours: project.budgetHours,
      client: project.client,
      tasks: project.tasks || [],
      hourlyRate: project.hourlyRate,
      team: project.team,
    });
    setIsEditDialogOpen(true);
  }, []);

  // Adds a task to the form if it doesn't already exist
  const addTask = useCallback(() => {
    if (taskInput.trim() && !formData.tasks.includes(taskInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        tasks: [...prev.tasks, taskInput.trim()],
      }));
      setTaskInput('');
    }
  }, [taskInput, formData.tasks]);

  // Removes a task from the form
  const removeTask = useCallback((taskToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((task) => task !== taskToRemove),
    }));
  }, []);

  // Load data on mount
  useEffect(() => {
    fetchProjects();
    fetchClients();
  }, [fetchProjects, fetchClients]);

  // Re-apply filters when projects or filters change
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  return {
    projects,
    filteredProjects,
    clients,
    loading,
    error,
    statusFilter,
    clientFilter,
    setStatusFilter,
    setClientFilter,
    isAddDialogOpen,
    isEditDialogOpen,
    setIsAddDialogOpen,
    setIsEditDialogOpen,
    formData,
    editingProject,
    taskInput,
    setFormData,
    setEditingProject,
    setTaskInput,
    handleCreateProject,
    handleEditProject,
    handleDeleteProject,
    handleStatusToggle,
    openEditDialog,
    resetForm,
    addTask,
    removeTask,
    formatCurrency: formatters.currency,
    formatDate: formatters.date,
    isConfirmDialogOpen,
    setIsConfirmDialogOpen,
    confirmDeleteProject,
    projectToDelete,
  };
};
