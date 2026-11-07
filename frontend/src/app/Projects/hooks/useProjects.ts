'use client';

import { useState, useEffect, useCallback } from 'react';
import { ProjectEntry, CreateProjectData } from '@/types/ProjectEntry';
import { formatters, PROJECT_CONSTANTS } from '../utils/projectUtils';
import {
  fetchProjects as fetchAllProjects,
  fetchProjectClients,
  createProject,
  updateProject,
  deleteProject,
} from '@/lib/api/projects/projectsApi';
import { cacheGet, cacheSet, cacheIsStale } from '@/lib/cache';

const PROJECTS_KEY = 'projects:all';
const CLIENTS_KEY = 'projects:clients';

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
  // seed from cache so a revisit paints instantly instead of a blank spinner
  const cachedProjects = cacheGet<ProjectEntry[]>(PROJECTS_KEY);
  const cachedClients = cacheGet<string[]>(CLIENTS_KEY);

  // Project data
  const [projects, setProjects] = useState<ProjectEntry[]>(cachedProjects ?? []);
  const [filteredProjects, setFilteredProjects] = useState<ProjectEntry[]>(cachedProjects ?? []);
  const [clients, setClients] = useState<string[]>(cachedClients ?? []);

  // Loading and error states
  const [loading, setLoading] = useState(!cachedProjects);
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

  // Loads all projects from the API. Only shows the full spinner when we have
  // nothing cached, otherwise it's a quiet background refresh.
  const fetchProjects = useCallback(async () => {
    try {
      setLoading(cacheGet<ProjectEntry[]>(PROJECTS_KEY) === undefined);
      setError(null);
      const data = await fetchAllProjects();
      setProjects(data);
      cacheSet(PROJECTS_KEY, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  }, []);

  // Loads client list for the filter dropdown
  const fetchClients = useCallback(async () => {
    try {
      const data = await fetchProjectClients({ showToast: false });
      setClients(data);
      cacheSet(CLIENTS_KEY, data);
    } catch (err) {
      console.error('Failed to fetch clients:', err);
    }
  }, []);

  // Update the project list and keep the cache in sync
  const commitProjects = useCallback((next: (prev: ProjectEntry[]) => ProjectEntry[]) => {
    setProjects((prev) => {
      const updated = next(prev);
      cacheSet(PROJECTS_KEY, updated);
      return updated;
    });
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
        const newProject = await createProject(formData);
        commitProjects((prev) => [...prev, newProject]);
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
        const updatedProject = await updateProject(editingProject.id!, updatedData);
        commitProjects((prev) =>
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

  // Actually deletes the project after user confirms.
  // Drop it from the list right away, restore it if the request fails.
  const confirmDeleteProject = useCallback(async () => {
    if (!projectToDelete) return;

    const snapshot = projects;
    commitProjects((prev) => prev.filter((p) => p.id !== projectToDelete));
    setIsConfirmDialogOpen(false);
    setProjectToDelete(null);

    try {
      await deleteProject(projectToDelete);
      fetchClients(); // refresh client list
    } catch (err) {
      commitProjects(() => snapshot);
      setError(err instanceof Error ? err.message : 'Failed to delete project');
    }
  }, [projectToDelete, projects, commitProjects, fetchClients]);

  // Toggles project status between "in-progress" and "completed".
  // Update the badge instantly, roll back if the save didnt work.
  const handleStatusToggle = useCallback(async (project: ProjectEntry) => {
    const newStatus = project.status === 'in-progress' ? 'completed' : 'in-progress';

    commitProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, status: newStatus } : p))
    );

    try {
      const updatedProject = await updateProject(project.id!, {
        ...project,
        status: newStatus,
      });
      commitProjects((prev) =>
        prev.map((p) => (p.id === project.id ? updatedProject : p))
      );
    } catch (err) {
      commitProjects((prev) =>
        prev.map((p) => (p.id === project.id ? project : p))
      );
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  }, [commitProjects]);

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

  // Load data on mount. Skip the projects call while the cache is still fresh,
  // clients are cheap so we just keep them in sync.
  useEffect(() => {
    if (cacheIsStale(PROJECTS_KEY)) {
      fetchProjects();
    }
    fetchClients();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
