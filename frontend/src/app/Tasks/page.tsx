'use client'

import React from 'react'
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
import { RefreshCw } from 'lucide-react'
import { MESSAGES } from './constants'
import { useTheme } from '@/contexts/ThemeContext'

// main task management page
function Tasks() {
  const { themeColors } = useTheme()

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
    <ProtectedRoute>
      <div
        className="min-h-screen transition-colors duration-300"
        style={{ backgroundColor: themeColors.background }}
      >
        <div className="container mx-auto px-4 py-8">
        {/* header section */}
        <div className="flex justify-between items-center mb-6">
          <TaskHeader onAddTask={openCreateDialog} themeColors={themeColors} />
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            disabled={isLoading}
            className="flex items-center gap-2"
            style={{ borderColor: themeColors.accent }}
          >
            <RefreshCw
              className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}
              style={{ color: themeColors.secondary }}
            />
            Refresh
          </Button>
        </div>

        {/* dialog for creating task */}
        <TaskForm
          isOpen={dialogState.isCreateOpen}
          onClose={closeCreateDialog}
          onSubmit={createTask}
          isLoading={isLoading}
          title={MESSAGES.CREATE_TITLE}
          description={MESSAGES.CREATE_DESCRIPTION}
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
          title={MESSAGES.EDIT_TITLE}
          description={MESSAGES.EDIT_DESCRIPTION}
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

        {/* list of tasks */}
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
      </div>
    </ProtectedRoute>
  )
}

export default Tasks
