'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus } from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import ProjectFilters from './components/ProjectFilters';
import ProjectTable from './components/ProjectTable';
import ProjectForm from './components/ProjectForm';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import { useProjects } from './hooks/useProjects';
import { useTheme } from '@/contexts/ThemeContext';

// Main Projects page - shows list of all projects with CRUD operations
const Projects = () => {
  const { themeColors } = useTheme();

  // Get all project data and handlers from custom hook
  const {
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
    addTask,
    removeTask,
    formatCurrency,
    formatDate,
    isConfirmDialogOpen,
    setIsConfirmDialogOpen,
    confirmDeleteProject,
  } = useProjects();

  // Show spinner while loading data
  if (loading) {
    return (
      <div className="p-6" style={{ backgroundColor: themeColors.background }}>
        <div className="flex items-center justify-center py-8">
          <div
            className="animate-spin rounded-full h-8 w-8 border-b-2"
            style={{ borderColor: themeColors.primary }}
          />
          <span className="ml-2" style={{ color: themeColors.secondary }}>
            Loading projects...
          </span>
        </div>
      </div>
    );
  }

  // Show error message if something went wrong
  if (error) {
    return (
      <div className="p-6" style={{ backgroundColor: themeColors.background }}>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="text-lg font-medium text-red-800 mb-2">
            Error Loading Projects
          </h3>
          <p className="text-red-600">{error}</p>
          <Button
            onClick={() => window.location.reload()}
            className="mt-3"
            variant="outline"
            style={{ borderColor: themeColors.primary, color: themeColors.primary }}
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen p-6" style={{ backgroundColor: themeColors.background }}>
        <div className="max-w-7xl mx-auto">

          {/* Page header with title and add button */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold" style={{ color: themeColors.primary }}>
                Projects
              </h1>
              <p className="mt-1" style={{ color: themeColors.secondary }}>
                Manage your projects, track progress, and monitor budgets
              </p>
            </div>

            {/* Add new project dialog */}
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  style={{ backgroundColor: themeColors.primary, color: '#FFFFFF' }}
                  className="hover:opacity-90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Project
                </Button>
              </DialogTrigger>
              <DialogContent
                className="sm:max-w-[600px]"
                style={{ backgroundColor: themeColors.background }}
              >
                <DialogHeader>
                  <DialogTitle style={{ color: themeColors.primary }}>
                    Create New Project
                  </DialogTitle>
                  <DialogDescription style={{ color: themeColors.secondary }}>
                    Fill in the project details below. All fields are required.
                  </DialogDescription>
                </DialogHeader>
                <ProjectForm
                  isEdit={false}
                  formData={formData}
                  onFormDataChange={setFormData}
                  onSubmit={handleCreateProject}
                  onCancel={() => setIsAddDialogOpen(false)}
                  taskInput={taskInput}
                  onTaskInputChange={setTaskInput}
                  onAddTask={addTask}
                  onRemoveTask={removeTask}
                />
              </DialogContent>
            </Dialog>
          </div>

          {/* Filter bar - status and client filters */}
          <ProjectFilters
            statusFilter={statusFilter}
            clientFilter={clientFilter}
            clients={clients}
            onStatusChange={setStatusFilter}
            onClientChange={setClientFilter}
            filteredCount={filteredProjects.length}
            totalCount={projects.length}
          />

          {/* Projects table */}
          <ProjectTable
            projects={filteredProjects}
            onStatusToggle={handleStatusToggle}
            onEditProject={openEditDialog}
            onDeleteProject={handleDeleteProject}
            formatCurrency={formatCurrency}
            formatDate={formatDate}
          />

          {/* Edit project dialog */}
          <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogContent
              className="sm:max-w-[600px]"
              style={{ backgroundColor: themeColors.background }}
            >
              <DialogHeader>
                <DialogTitle style={{ color: themeColors.primary }}>
                  Edit Project
                </DialogTitle>
                <DialogDescription style={{ color: themeColors.secondary }}>
                  Update the project details below.
                </DialogDescription>
              </DialogHeader>
              <ProjectForm
                isEdit={true}
                formData={formData}
                editingProject={editingProject}
                onFormDataChange={setFormData}
                onEditingProjectChange={setEditingProject}
                onSubmit={handleEditProject}
                onCancel={() => {
                  setIsEditDialogOpen(false);
                  setEditingProject(null);
                }}
                taskInput={taskInput}
                onTaskInputChange={setTaskInput}
                onAddTask={addTask}
                onRemoveTask={removeTask}
              />
            </DialogContent>
          </Dialog>

          {/* Delete confirmation popup */}
          <ConfirmDialog
            open={isConfirmDialogOpen}
            onOpenChange={setIsConfirmDialogOpen}
            onConfirm={confirmDeleteProject}
            title="Delete Project"
            description="Are you sure you want to delete this project? This action cannot be undone."
            confirmText="Delete"
            variant="danger"
            themeColors={themeColors}
          />
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Projects;
