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
import { useSession } from 'next-auth/react';
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext';

function ProjectsContent() {
  const { themeColors } = useTheme();
  const { t } = useTranslation();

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

  if (loading) {
    return (
      <div className="p-3 sm:p-4 md:p-6" style={{ backgroundColor: themeColors.background }}>
        <div className="flex items-center justify-center py-8">
          <div
            className="animate-spin rounded-full h-8 w-8 border-b-2"
            style={{ borderColor: themeColors.primary }}
          />
          <span className="ml-2" style={{ color: themeColors.secondary }}>
            {t.projects.loading}
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-3 sm:p-4 md:p-6" style={{ backgroundColor: themeColors.background }}>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4">
          <h3 className="text-base sm:text-lg font-medium text-red-800 mb-2">
            {t.projects.errors.loadingTitle}
          </h3>
          <p className="text-red-600">{error}</p>
          <Button
            onClick={() => window.location.reload()}
            className="mt-3"
            variant="outline"
            style={{ borderColor: themeColors.primary, color: themeColors.primary }}
          >
            {t.projects.buttons.tryAgain}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6" style={{ backgroundColor: themeColors.background }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4 sm:mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: themeColors.primary }}>
              {t.projects.header.title}
            </h1>
            <p className="text-sm sm:text-base mt-0.5 sm:mt-1" style={{ color: themeColors.secondary }}>
              {t.projects.header.subtitle}
            </p>
          </div>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button
                style={{ backgroundColor: themeColors.primary, color: '#FFFFFF' }}
                className="hover:opacity-90 w-full sm:w-auto"
              >
                <Plus className="w-4 h-4 mr-2" />
                {t.projects.buttons.addNewProject}
              </Button>
            </DialogTrigger>
            <DialogContent
              className="sm:max-w-[600px]"
              style={{ backgroundColor: themeColors.background }}
            >
              <DialogHeader>
                <DialogTitle style={{ color: themeColors.primary }}>
                  {t.projects.dialogs.createTitle}
                </DialogTitle>
                <DialogDescription style={{ color: themeColors.secondary }}>
                  {t.projects.dialogs.createDescription}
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

        <ProjectFilters
          statusFilter={statusFilter}
          clientFilter={clientFilter}
          clients={clients}
          onStatusChange={setStatusFilter}
          onClientChange={setClientFilter}
          filteredCount={filteredProjects.length}
          totalCount={projects.length}
        />

        <ProjectTable
          projects={filteredProjects}
          onStatusToggle={handleStatusToggle}
          onEditProject={openEditDialog}
          onDeleteProject={handleDeleteProject}
          formatCurrency={formatCurrency}
          formatDate={formatDate}
        />

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent
            className="sm:max-w-[600px]"
            style={{ backgroundColor: themeColors.background }}
          >
            <DialogHeader>
              <DialogTitle style={{ color: themeColors.primary }}>
                {t.projects.dialogs.editTitle}
              </DialogTitle>
              <DialogDescription style={{ color: themeColors.secondary }}>
                {t.projects.dialogs.editDescription}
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

        <ConfirmDialog
          open={isConfirmDialogOpen}
          onOpenChange={setIsConfirmDialogOpen}
          onConfirm={confirmDeleteProject}
          title={t.projects.dialogs.deleteTitle}
          description={t.projects.dialogs.deleteDescription}
          confirmText={t.projects.dialogs.deleteConfirm}
          variant="danger"
          themeColors={themeColors}
        />
      </div>
    </div>
  );
}

const Projects = () => {
  const { data: session } = useSession();

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        <ProjectsContent />
      </TranslationProvider>
    </ProtectedRoute>
  );
};

export default Projects;
