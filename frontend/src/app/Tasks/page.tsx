'use client'

import React from 'react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useTasks } from './hooks/useTasks'
import {
  TaskHeader,
  TaskForm,
  TaskFilters,
  TaskList,
  DeleteConfirmDialog
} from './components'
import { Button } from '@/components/ui/button'
import { RefreshCw } from 'lucide-react'

function Tasks() {
  const {
    // Data
    tasks,
    filteredTasks,
    isLoading,
    filters,
    dialogState,
    availableProjects,
    
    // Actions
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    fetchTasks,
    
    // Dialog management
    openCreateDialog,
    closeCreateDialog,
    openEditDialog,
    closeEditDialog,
    openDeleteDialog,
    closeDeleteDialog,
    
    // Filter management
    updateFilters
  } = useTasks()

  const handleRefresh = async () => {
    await fetchTasks()
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
      {/* Header */}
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

      {/* Create Task Form */}
      <TaskForm
        isOpen={dialogState.isCreateOpen}
        onClose={closeCreateDialog}
        onSubmit={createTask}
        isLoading={isLoading}
        title="Create New Task"
        description="Add a new task to your project. Fill in all the required details."
        availableProjects={availableProjects}
      />

      {/* Edit Task Form */}
      <TaskForm
        isOpen={dialogState.isEditOpen}
        onClose={closeEditDialog}
        onSubmit={updateTask}
        isLoading={isLoading}
        task={dialogState.selectedTask || undefined}
        title="Edit Task"
        description="Update the task details. All changes will be saved automatically."
        availableProjects={availableProjects}
      />

      {/* Filters */}
      <TaskFilters
        filters={filters}
        onFiltersChange={updateFilters}
        availableProjects={availableProjects}
        totalTasks={tasks.length}
        filteredCount={filteredTasks.length}
      />

      {/* Task List */}
      <TaskList
        tasks={filteredTasks}
        onStatusChange={updateTaskStatus}
        onEdit={openEditDialog}
        onDelete={openDeleteDialog}
        onAddTask={openCreateDialog}
        isEmpty={filteredTasks.length === 0}
        isFiltered={tasks.length > 0 && filteredTasks.length === 0}
      />

      {/* Delete Confirmation Dialog */}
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