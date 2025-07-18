'use client'

import React from 'react'
import { useTasks } from './hooks/useTasks'
import { 
  TaskHeader, 
  TaskForm, 
  TaskFilters, 
  TaskList, 
  DeleteConfirmDialog 
} from './components'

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

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <TaskHeader onAddTask={openCreateDialog} />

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

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        isOpen={dialogState.isDeleteOpen}
        task={dialogState.selectedTask}
        onClose={closeDeleteDialog}
        onConfirm={deleteTask}
        isLoading={isLoading}
      />

      {/* Filters */}
      <TaskFilters
        filters={filters}
        onFiltersChange={updateFilters}
        availableProjects={availableProjects}
        totalTasks={tasks.length}
        filteredCount={filteredTasks.length}
      />

      {/* Tasks List */}
      <TaskList
        tasks={filteredTasks}
        onStatusChange={updateTaskStatus}
        onEdit={openEditDialog}
        onDelete={openDeleteDialog}
        onAddTask={openCreateDialog}
        isEmpty={filteredTasks.length === 0}
        isFiltered={tasks.length > 0 && filteredTasks.length === 0}
      />
    </div>
  )
}

export default Tasks