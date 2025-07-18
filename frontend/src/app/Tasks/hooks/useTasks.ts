import { useState, useEffect } from 'react'
import { Task, TaskFormData, TaskFilters, TaskDialogState } from '../types'

export const useTasks = () => {
  // State for tasks
  const [tasks, setTasks] = useState<Task[]>([])
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // State for filters
  const [filters, setFilters] = useState<TaskFilters>({
    status: 'All',
    project: 'All'
  })

  // State for dialogs
  const [dialogState, setDialogState] = useState<TaskDialogState>({
    isCreateOpen: false,
    isEditOpen: false,
    isDeleteOpen: false,
    selectedTask: null
  })

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/tasks')
      if (response.ok) {
        const data = await response.json()
        setTasks(data)
        setFilteredTasks(data)
      }
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  // Filter tasks based on current filters
  useEffect(() => {
    let filtered = tasks

    if (filters.status !== 'All') {
      filtered = filtered.filter(task => task.status === filters.status)
    }

    if (filters.project !== 'All') {
      filtered = filtered.filter(task => task.project === filters.project)
    }

    setFilteredTasks(filtered)
  }, [tasks, filters])

  // Load tasks on mount
  useEffect(() => {
    fetchTasks()
  }, [])

  // Create new task
  const createTask = async (data: TaskFormData) => {
    setIsLoading(true)
    try {
      const response = await fetch('http://localhost:8080/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          status: 'In Progress'
        }),
      })

      if (response.ok) {
        const newTask = await response.json()
        setTasks(prev => [...prev, newTask])
        closeCreateDialog()
        return true
      }
    } catch (error) {
      console.error('Error creating task:', error)
    } finally {
      setIsLoading(false)
    }
    return false
  }

  // Update task
  const updateTask = async (data: TaskFormData) => {
    if (!dialogState.selectedTask) return false
    
    setIsLoading(true)
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${dialogState.selectedTask.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          status: dialogState.selectedTask.status
        }),
      })

      if (response.ok) {
        const updatedTask = await response.json()
        setTasks(prev => prev.map(task => 
          task.id === dialogState.selectedTask!.id ? updatedTask : task
        ))
        closeEditDialog()
        return true
      }
    } catch (error) {
      console.error('Error updating task:', error)
    } finally {
      setIsLoading(false)
    }
    return false
  }

  // Update task status
  const updateTaskStatus = async (taskId: number, newStatus: 'In Progress' | 'Completed') => {
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${taskId}/status?status=${newStatus}`, {
        method: 'PATCH',
      })

      if (response.ok) {
        setTasks(prev => prev.map(task => 
          task.id === taskId ? { ...task, status: newStatus } : task
        ))
      }
    } catch (error) {
      console.error('Error updating task status:', error)
    }
  }

  // Delete task
  const deleteTask = async (taskId: number) => {
    setIsLoading(true)
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${taskId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setTasks(prev => prev.filter(task => task.id !== taskId))
        closeDeleteDialog()
      }
    } catch (error) {
      console.error('Error deleting task:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Dialog management functions
  const openCreateDialog = () => {
    setDialogState(prev => ({
      ...prev,
      isCreateOpen: true
    }))
  }

  const closeCreateDialog = () => {
    setDialogState(prev => ({
      ...prev,
      isCreateOpen: false
    }))
  }

  const openEditDialog = (task: Task) => {
    setDialogState(prev => ({
      ...prev,
      isEditOpen: true,
      selectedTask: task
    }))
  }

  const closeEditDialog = () => {
    setDialogState(prev => ({
      ...prev,
      isEditOpen: false,
      selectedTask: null
    }))
  }

  const openDeleteDialog = (task: Task) => {
    setDialogState(prev => ({
      ...prev,
      isDeleteOpen: true,
      selectedTask: task
    }))
  }

  const closeDeleteDialog = () => {
    setDialogState(prev => ({
      ...prev,
      isDeleteOpen: false,
      selectedTask: null
    }))
  }

  // Filter management
  const updateFilters = (newFilters: Partial<TaskFilters>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }))
  }

  return {
    // Data
    tasks,
    filteredTasks,
    isLoading,
    filters,
    dialogState,
    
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
    updateFilters,
    
    // Computed values
    availableProjects: Array.from(new Set([
      'Project Alpha', 'Project Beta', 'Project Gamma', 'Project Delta',
      ...tasks.map(task => task.project)
    ]))
  }
} 