import { useState, useEffect, useCallback } from 'react'
import { Task, TaskFormData, TaskFilters, TaskDialogState } from '../types'
import { DEFAULT_FILTERS } from '../constants'
import { sortTasksByTimestamp } from '../utils'
import * as api from '../services/api'
import { cacheGet, cacheSet, cacheIsStale } from '@/lib/cache'

const CACHE_KEY = 'tasks:all'

// main hook for task management
// handles all the task operations and state
export const useTasks = () => {
  // seed from cache so coming back to the page shows tasks right away
  const cached = cacheGet<Task[]>(CACHE_KEY)

  // task data
  const [tasks, setTasks] = useState<Task[]>(cached ?? [])
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(cached ?? [])
  // only block on first load when we got nothing cached yet
  const [isLoading, setIsLoading] = useState(!cached)
  const [projects, setProjects] = useState<string[]>([])

  // filters
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS)

  // dialog states
  const [dialogState, setDialogState] = useState<TaskDialogState>({
    isCreateOpen: false,
    isEditOpen: false,
    isDeleteOpen: false,
    selectedTask: null,
  })

  // fetch all tasks from backend
  const fetchTasks = useCallback(async () => {
    setIsLoading(true)
    try {
      // get projects first cuz we need them for voice task conversion
      const projectsList = await api.fetchProjects()
      setProjects(projectsList)

      // get both types of tasks at same time
      const [manualTasks, voiceTasks] = await Promise.all([
        api.fetchManualTasks(),
        api.fetchVoiceTasks(projectsList),
      ])

      // put them together and sort by date
      const allTasks = [...manualTasks, ...voiceTasks]
      const sortedTasks = sortTasksByTimestamp(allTasks)

      setTasks(sortedTasks)
      setFilteredTasks(sortedTasks)
      cacheSet(CACHE_KEY, sortedTasks)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // update the list and keep the cache in sync in one shot
  const commitTasks = useCallback((next: (prev: Task[]) => Task[]) => {
    setTasks((prev) => {
      const updated = next(prev)
      cacheSet(CACHE_KEY, updated)
      return updated
    })
  }, [])

  // apply filters when tasks or filter changes
  useEffect(() => {
    let filtered = tasks

    if (filters.status !== 'All') {
      filtered = filtered.filter((task) => task.status === filters.status)
    }

    if (filters.project !== 'All') {
      filtered = filtered.filter((task) => task.project === filters.project)
    }

    if (filters.source !== 'All') {
      filtered = filtered.filter((task) => task.source === filters.source)
    }

    setFilteredTasks(filtered)
  }, [tasks, filters])

  // load tasks on first render. if cache is still fresh we skip the network call,
  // otherwise revalidate in the background (cached list is already on screen)
  useEffect(() => {
    if (cacheIsStale(CACHE_KEY)) {
      fetchTasks()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchTasks])

  // functions to open/close dialogs
  const openCreateDialog = useCallback(() => {
    setDialogState((prev) => ({
      ...prev,
      isCreateOpen: true,
    }))
  }, [])

  const closeCreateDialog = useCallback(() => {
    setDialogState((prev) => ({
      ...prev,
      isCreateOpen: false,
    }))
  }, [])

  const openEditDialog = useCallback((task: Task) => {
    setDialogState((prev) => ({
      ...prev,
      isEditOpen: true,
      selectedTask: task,
    }))
  }, [])

  const closeEditDialog = useCallback(() => {
    setDialogState((prev) => ({
      ...prev,
      isEditOpen: false,
      selectedTask: null,
    }))
  }, [])

  const openDeleteDialog = useCallback((task: Task) => {
    setDialogState((prev) => ({
      ...prev,
      isDeleteOpen: true,
      selectedTask: task,
    }))
  }, [])

  const closeDeleteDialog = useCallback(() => {
    setDialogState((prev) => ({
      ...prev,
      isDeleteOpen: false,
      selectedTask: null,
    }))
  }, [])

  // create new task
  const createTask = useCallback(
    async (data: TaskFormData) => {
      setIsLoading(true)
      try {
        const newTask = await api.createTask(data)
        if (newTask) {
          commitTasks((prev) => [newTask, ...prev])
          closeCreateDialog()
          return true
        }
      } catch (error) {
        console.error('Error creating task:', error)
      } finally {
        setIsLoading(false)
      }
      return false
    },
    [closeCreateDialog]
  )

  // update existing task
  const updateTask = useCallback(
    async (data: TaskFormData) => {
      if (!dialogState.selectedTask || dialogState.selectedTask.source === 'voice') {
        return false
      }

      setIsLoading(true)
      try {
        const updatedTask = await api.updateTask(
          dialogState.selectedTask.id,
          data,
          dialogState.selectedTask.status
        )

        if (updatedTask) {
          commitTasks((prev) =>
            prev.map((task) =>
              task.id === dialogState.selectedTask!.id ? updatedTask : task
            )
          )
          closeEditDialog()
          return true
        }
      } catch (error) {
        console.error('Error updating task:', error)
      } finally {
        setIsLoading(false)
      }
      return false
    },
    [dialogState.selectedTask, closeEditDialog]
  )

  // change task status between completed and in progress.
  // flip it right away so the checkbox feels instant, revert if the save fails
  const updateTaskStatus = useCallback(
    async (taskId: number | string, newStatus: 'In Progress' | 'Completed') => {
      const task = tasks.find((t) => t.id === taskId)
      if (!task) return

      const prevStatus = task.status
      commitTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
      )

      // voice tasks are local only, nothing to persist
      if (task.source === 'voice') return

      const success = await api.updateTaskStatus(taskId, newStatus)
      if (!success) {
        // put it back the way it was
        commitTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, status: prevStatus } : t))
        )
      }
    },
    [tasks, commitTasks]
  )

  // delete task, works for both manual and voice.
  // remove from the list first, add it back if the request didnt go through
  const deleteTask = useCallback(
    async (taskId: number | string) => {
      const task = tasks.find((t) => t.id === taskId)
      if (!task) return

      const snapshot = tasks
      commitTasks((prev) => prev.filter((t) => t.id !== taskId))
      closeDeleteDialog()

      try {
        const success =
          task.source === 'voice'
            ? await api.deleteVoiceTask(taskId)
            : await api.deleteManualTask(taskId)

        if (!success) {
          commitTasks(() => snapshot)
        }
      } catch (error) {
        console.error('Error deleting task:', error)
        commitTasks(() => snapshot)
      }
    },
    [tasks, commitTasks, closeDeleteDialog]
  )

  // update filter values
  const updateFilters = useCallback((newFilters: Partial<TaskFilters>) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }))
  }, [])

  // get unique projects from both api and existing tasks
  const availableProjects = Array.from(
    new Set([...projects, ...tasks.map((task) => task.project)])
  )

  return {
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
    updateFilters,
  }
}
