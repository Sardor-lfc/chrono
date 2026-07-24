'use client'

import React from 'react'
import { useSession } from 'next-auth/react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useTasks } from './hooks/useTasks'
import {
  TaskHeader,
  TaskForm,
  TaskFilters,
  TaskList,
  DeleteConfirmDialog,
} from './components'
import { Button } from '@/components/ui/button'
import { SkeletonList } from '@/components/ui/skeleton'
import { RefreshCw } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { PageLayout } from '@/components/layout'

function TasksContent() {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const {
    // data
    tasks,
    filteredTasks,
    isLoading,
    filters,
    dialogState,
    availableProjects,

    // actions
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    fetchTasks,

    // dialog stuff
    openCreateDialog,
    closeCreateDialog,
    openEditDialog,
    closeEditDialog,
    openDeleteDialog,
    closeDeleteDialog,

    // filters
    updateFilters,
  } = useTasks()

  const handleRefresh = async () => {
    await fetchTasks()
  }

  return (
    <PageLayout>
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
          <TaskHeader onAddTask={openCreateDialog} themeColors={themeColors} />
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            disabled={isLoading}
            className="flex items-center gap-2 self-end sm:self-auto"
            style={{ borderColor: themeColors.accent }}
          >
            <RefreshCw
              className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}
              style={{ color: themeColors.secondary }}
            />
            <span className="hidden sm:inline">{t.tasks.buttons.refresh}</span>
          </Button>
        </div>

        {/* dialog for creating task */}
        <TaskForm
          isOpen={dialogState.isCreateOpen}
          onClose={closeCreateDialog}
          onSubmit={createTask}
          isLoading={isLoading}
          title={t.tasks.dialogs.createTitle}
          description={t.tasks.dialogs.createDescription}
          availableProjects={availableProjects}
          themeColors={themeColors}
        />

        {/* dialog for editing task */}
        <TaskForm
          isOpen={dialogState.isEditOpen}
          onClose={closeEditDialog}
          onSubmit={updateTask}
          isLoading={isLoading}
          task={dialogState.selectedTask || undefined}
          title={t.tasks.dialogs.editTitle}
          description={t.tasks.dialogs.editDescription}
          availableProjects={availableProjects}
          themeColors={themeColors}
        />

        {/* filters */}
        <TaskFilters
          filters={filters}
          onFiltersChange={updateFilters}
          availableProjects={availableProjects}
          totalTasks={tasks.length}
          filteredCount={filteredTasks.length}
          themeColors={themeColors}
        />

        {/* list of tasks - show skeleton on the very first load */}
        {isLoading && tasks.length === 0 ? (
          <SkeletonList rows={5} />
        ) : (
          <TaskList
            tasks={filteredTasks}
            onStatusChange={updateTaskStatus}
            onEdit={openEditDialog}
            onDelete={openDeleteDialog}
            onAddTask={openCreateDialog}
            isEmpty={filteredTasks.length === 0}
            isFiltered={tasks.length > 0 && filteredTasks.length === 0}
            themeColors={themeColors}
          />
        )}

        {/* delete confirmation */}
        <DeleteConfirmDialog
          isOpen={dialogState.isDeleteOpen}
          onClose={closeDeleteDialog}
          onConfirm={deleteTask}
          task={dialogState.selectedTask}
          isLoading={isLoading}
          themeColors={themeColors}
        />
      </div>
    </PageLayout>
  )
}

function Tasks() {
  const { data: session } = useSession()

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        <TasksContent />
      </TranslationProvider>
    </ProtectedRoute>
  )
}

export default Tasks
