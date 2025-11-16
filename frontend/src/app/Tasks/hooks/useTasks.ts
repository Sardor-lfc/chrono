import { useState, useEffect, useCallback } from 'react'
import { Task, TaskFormData, TaskFilters, TaskDialogState, VoiceTranscription } from '../types'

export const useTasks = () => {
  // State for tasks
  const [tasks, setTasks] = useState<Task[]>([])
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [projects, setProjects] = useState<string[]>([])

  // State for filters
  const [filters, setFilters] = useState<TaskFilters>({
    status: 'All',
    project: 'All',
    source: 'All'
  })

  // State for dialogs
  const [dialogState, setDialogState] = useState<TaskDialogState>({
    isCreateOpen: false,
    isEditOpen: false,
    isDeleteOpen: false,
    selectedTask: null
  })

  // Convert voice transcription to Task format
  const convertVoiceToTask = useCallback((transcription: VoiceTranscription, availableProjects: string[]): Task => {
    // Extract task information from transcription text
    const text = transcription.text.toLowerCase()

    // Try to extract project name by checking if any project name is mentioned in the text
    let project = 'General'
    for (const projectName of availableProjects) {
      if (text.includes(projectName.toLowerCase())) {
        project = projectName
        break
      }
    }

    // Try to extract hours (look for numbers followed by "hour" or "hours")
    let hoursToSpend = 1
    const hourMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:hour|hr)/i)
    if (hourMatch) {
      hoursToSpend = parseFloat(hourMatch[1])
    }

    // Try to extract team
    let team = 'Development'
    if (text.includes('design')) team = 'Design'
    else if (text.includes('marketing')) team = 'Marketing'
    else if (text.includes('qa') || text.includes('test')) team = 'QA'

    return {
      id: `voice_${transcription.filename}`,
      taskName: transcription.text.length > 50
        ? transcription.text.substring(0, 50) + '...'
        : transcription.text,
      hoursToSpend,
      budgetHours: hoursToSpend + 1, // Add buffer
      project,
      team,
      status: 'In Progress' as const,
      description: transcription.text,
      source: 'voice' as const,
      timestamp: transcription.timestamp,
      originalTranscription: transcription.text
    }
  }, [])

  // Fetch projects from backend
  const fetchProjects = useCallback(async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects?paginated=false`)
      if (response.ok) {
        const data = await response.json()
        // Extract project names from the fetched projects
        const projectNames = data.map((project: any) => project.name)
        setProjects(projectNames)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    }
  }, [])

  // Fetch manual tasks from backend
  const fetchManualTasks = useCallback(async (): Promise<Task[]> => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks`)
      if (response.ok) {
        const data = await response.json()
        return data.map((task: any) => ({
          ...task,
          source: 'manual' as const
        }))
      }
    } catch (error) {
      console.error('Error fetching manual tasks:', error)
    }
    return []
  }, [])

  // Fetch voice transcriptions from backend
  const fetchVoiceTranscriptions = useCallback(async (projectsList: string[]): Promise<Task[]> => {
    try {
      const response = await fetch('http://localhost:8000/transcriptions')
      if (response.ok) {
        const data = await response.json()
        if (data.transcriptions) {
          return data.transcriptions.map((transcription: VoiceTranscription) =>
            convertVoiceToTask(transcription, projectsList)
          )
        }
      }
    } catch (error) {
      console.error('Error fetching voice transcriptions:', error)
    }
    return []
  }, [convertVoiceToTask])

  // Fetch all tasks (both manual and voice)
  const fetchTasks = useCallback(async () => {
    setIsLoading(true)
    try {
      // Fetch current projects first to use for voice task conversion
      let currentProjects: string[] = []
      try {
        const projectsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects?paginated=false`)
        if (projectsResponse.ok) {
          const projectsData = await projectsResponse.json()
          currentProjects = projectsData.map((p: any) => p.name)
          setProjects(currentProjects)
        }
      } catch (err) {
        console.error('Error fetching projects for tasks:', err)
      }

      const [manualTasks, voiceTasks] = await Promise.all([
        fetchManualTasks(),
        fetchVoiceTranscriptions(currentProjects)
      ])

      const allTasks = [...manualTasks, ...voiceTasks]
      // Sort by timestamp/id, most recent first
      allTasks.sort((a, b) => {
        if (a.timestamp && b.timestamp) {
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        }
        if (a.timestamp) return -1
        if (b.timestamp) return 1
        return (b.id as number) - (a.id as number)
      })

      setTasks(allTasks)
      setFilteredTasks(allTasks)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setIsLoading(false)
    }
  }, [fetchManualTasks, fetchVoiceTranscriptions])

  // Filter tasks based on current filters
  useEffect(() => {
    let filtered = tasks

    if (filters.status !== 'All') {
      filtered = filtered.filter(task => task.status === filters.status)
    }

    if (filters.project !== 'All') {
      filtered = filtered.filter(task => task.project === filters.project)
    }

    if (filters.source !== 'All') {
      filtered = filtered.filter(task => task.source === filters.source)
    }

    setFilteredTasks(filtered)
  }, [tasks, filters])

  // Create new task
  const closeCreateDialog = useCallback(() => {
    setDialogState(prev => ({
      ...prev,
      isCreateOpen: false
    }))
  }, [])

  const createTask = useCallback(async (data: TaskFormData) => {
    setIsLoading(true)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks`, {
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
        const taskWithSource = { ...newTask, source: 'manual' as const }
        setTasks(prev => [taskWithSource, ...prev])
        closeCreateDialog()
        return true
      }
    } catch (error) {
      console.error('Error creating task:', error)
    } finally {
      setIsLoading(false)
    }
    return false
  }, [closeCreateDialog])

  const closeEditDialog = useCallback(() => {
    setDialogState(prev => ({
      ...prev,
      isEditOpen: false,
      selectedTask: null
    }))
  }, [])

  // Update task (only for manual tasks)
  const updateTask = useCallback(async (data: TaskFormData) => {
    if (!dialogState.selectedTask || dialogState.selectedTask.source === 'voice') return false
    
    setIsLoading(true)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${dialogState.selectedTask.id}`, {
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
        const taskWithSource = { ...updatedTask, source: 'manual' as const }
        setTasks(prev => prev.map(task => 
          task.id === dialogState.selectedTask!.id ? taskWithSource : task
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
  }, [dialogState.selectedTask, closeEditDialog])

  // Update task status
  const updateTaskStatus = useCallback(async (taskId: number | string, newStatus: 'In Progress' | 'Completed') => {
    const task = tasks.find(t => t.id === taskId)
    if (!task) return
    
    if (task.source === 'voice') {
      // For voice tasks, just update locally since they're not stored in the main database
      setTasks(prev => prev.map(t => 
        t.id === taskId ? { ...t, status: newStatus } : t
      ))
      return
    }

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${taskId}/status?status=${newStatus}`, {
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
  }, [tasks])

  const closeDeleteDialog = useCallback(() => {
    setDialogState(prev => ({
      ...prev,
      isDeleteOpen: false,
      selectedTask: null
    }))
  }, [])

  // Delete task
  const deleteTask = useCallback(async (taskId: number | string) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task) return

    setIsLoading(true)
    try {
      if (task.source === 'voice') {
        // For voice tasks, delete from the transcription service
        const filename = taskId.toString().replace('voice_', '')
        const response = await fetch(`http://localhost:8000/transcriptions/${filename}`, {
          method: 'DELETE',
        })
        
        if (response.ok) {
          setTasks(prev => prev.filter(task => task.id !== taskId))
          closeDeleteDialog()
        }
      } else {
        // For manual tasks, delete from the main backend
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${taskId}`, {
          method: 'DELETE',
        })

        if (response.ok) {
          setTasks(prev => prev.filter(task => task.id !== taskId))
          closeDeleteDialog()
        }
      }
    } catch (error) {
      console.error('Error deleting task:', error)
    } finally {
      setIsLoading(false)
    }
  }, [tasks, closeDeleteDialog])

  // Dialog management functions
  const openCreateDialog = useCallback(() => {
    setDialogState(prev => ({
      ...prev,
      isCreateOpen: true
    }))
  }, [])

  const openEditDialog = useCallback((task: Task) => {
    setDialogState(prev => ({
      ...prev,
      isEditOpen: true,
      selectedTask: task
    }))
  }, [])

  const openDeleteDialog = useCallback((task: Task) => {
    setDialogState(prev => ({
      ...prev,
      isDeleteOpen: true,
      selectedTask: task
    }))
  }, [])

  // Filter management
  const updateFilters = useCallback((newFilters: Partial<TaskFilters>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }))
  }, [])

  // Load tasks on mount (projects are fetched within fetchTasks)
  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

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

    // Computed values - use fetched projects + any unique projects from existing tasks
    availableProjects: Array.from(new Set([
      ...projects,
      ...tasks.map(task => task.project)
    ]))
  }
} 