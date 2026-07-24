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
import { PageLayout, PageHeader } from '@/components/layout';
import { PageError } from '@/components/layout';
import { Skeleton, SkeletonList } from '@/components/ui/skeleton';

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
      <PageLayout>
        <div className="space-y-6">
          <Skeleton className="h-9 w-1/3" />
          <div className="flex gap-3">
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-10 w-40" />
          </div>
          <SkeletonList rows={6} />
        </div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout>
        <PageError
          title={t.projects.errors.loadingTitle}
          message={error}
          onRetry={() => window.location.reload()}
          retryText={t.projects.buttons.tryAgain}
        />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title={t.projects.header.title}
        subtitle={t.projects.header.subtitle}
        actions={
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
        }
      />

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
    </PageLayout>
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
