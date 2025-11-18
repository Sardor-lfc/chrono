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

// main task management page
function Tasks() {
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
      <div className="container mx-auto px-4 py-8">
        {/* header section */}
        <div className="flex justify-between items-center mb-6">
          <TaskHeader onAddTask={openCreateDialog} />
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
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
        />

        {/* filters */}
        <TaskFilters
          filters={filters}
          onFiltersChange={updateFilters}
          availableProjects={availableProjects}
          totalTasks={tasks.length}
          filteredCount={filteredTasks.length}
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
        />

        {/* delete confirmation */}
        <DeleteConfirmDialog
          isOpen={dialogState.isDeleteOpen}
          onClose={closeDeleteDialog}
          onConfirm={deleteTask}
          task={dialogState.selectedTask}
          isLoading={isLoading}
        />
      </div>
    </ProtectedRoute>
  )
}

export default Tasks
