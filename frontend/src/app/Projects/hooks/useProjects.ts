'use client';

import { useState, useEffect, useCallback } from 'react';
import { ProjectEntry, CreateProjectData } from '@/types/ProjectEntry';
import { projectApi, formatters, PROJECT_CONSTANTS } from '../utils/projectUtils';

export const useProjects = () => {
  const [projects, setProjects] = useState<ProjectEntry[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<ProjectEntry[]>([]);
  const [clients, setClients] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [clientFilter, setClientFilter] = useState<string>('all');
  
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectEntry | null>(null);
  const [formData, setFormData] = useState<CreateProjectData>(PROJECT_CONSTANTS.DEFAULT_PROJECT);
  const [taskInput, setTaskInput] = useState('');
  
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<number | null>(null);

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

  const fetchClients = useCallback(async () => {
    try {
      const data = await projectApi.getClients();
      setClients(data);
    } catch (err) {
      console.error('Failed to fetch clients:', err);
    }
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = [...projects];

    if (statusFilter !== 'all') {
      filtered = filtered.filter(project =>
        project.status?.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    if (clientFilter !== 'all') {
      filtered = filtered.filter(project => project.client === clientFilter);
    }

    setFilteredProjects(filtered);
  }, [projects, statusFilter, clientFilter]);

  const resetForm = useCallback(() => {
    setFormData(PROJECT_CONSTANTS.DEFAULT_PROJECT);
    setTaskInput('');
  }, []);

  const handleCreateProject = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newProject = await projectApi.createProject(formData);
      setProjects(prev => [...prev, newProject]);
      setIsAddDialogOpen(false);
      resetForm();
      fetchClients();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project');
    }
  }, [formData, fetchClients, resetForm]);

  const handleEditProject = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    try {
      const updatedData = { ...editingProject, ...formData };
      const updatedProject = await projectApi.updateProject(editingProject.id!, updatedData);
      setProjects(prev => prev.map(p => p.id === editingProject.id ? updatedProject : p));
      setIsEditDialogOpen(false);
      setEditingProject(null);
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project');
    }
  }, [editingProject, formData, resetForm]);

  const handleDeleteProject = useCallback((id: number) => {
    setProjectToDelete(id);
    setIsConfirmDialogOpen(true);
  }, []);

  const confirmDeleteProject = useCallback(async () => {
    if (!projectToDelete) return;

    try {
      await projectApi.deleteProject(projectToDelete);
      setProjects(prev => prev.filter(p => p.id !== projectToDelete));
      setIsConfirmDialogOpen(false);
      setProjectToDelete(null);
      fetchClients();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
    }
  }, [projectToDelete, fetchClients]);

  const handleStatusToggle = useCallback(async (project: ProjectEntry) => {
    const newStatus = project.status === 'in-progress' ? 'completed' : 'in-progress';

    try {
      const updatedProject = await projectApi.updateProject(project.id!, {
        ...project,
        status: newStatus
      });
      setProjects(prev => prev.map(p => p.id === project.id ? updatedProject : p));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  }, []);

  const openEditDialog = useCallback((project: ProjectEntry) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      budgetHours: project.budgetHours,
      client: project.client,
      tasks: project.tasks || [],
      hourlyRate: project.hourlyRate,
      team: project.team
    });
    setIsEditDialogOpen(true);
  }, []);

  const addTask = useCallback(() => {
    if (taskInput.trim() && !formData.tasks.includes(taskInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tasks: [...prev.tasks, taskInput.trim()]
      }));
      setTaskInput('');
    }
  }, [taskInput, formData.tasks]);

  const removeTask = useCallback((taskToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(task => task !== taskToRemove)
    }));
  }, []);

  useEffect(() => {
    fetchProjects();
    fetchClients();
  }, [fetchProjects, fetchClients]);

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
    projectToDelete
  };
}; 