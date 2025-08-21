import { useState, useEffect } from 'react'
import { Task, TaskFormData, TaskFilters, TaskDialogState, VoiceTranscription } from '../types'

export const useTasks = () => {
  // State for tasks
  const [tasks, setTasks] = useState<Task[]>([])
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(false)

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
  const convertVoiceToTask = (transcription: VoiceTranscription): Task => {
    // Extract task information from transcription text
    // This is a simple implementation - you can enhance it with better parsing
    const text = transcription.text.toLowerCase()
    
    // Try to extract project name (look for common project keywords)
    let project = 'General'
    if (text.includes('alpha')) project = 'Project Alpha'
    else if (text.includes('beta')) project = 'Project Beta'
    else if (text.includes('gamma')) project = 'Project Gamma'
    else if (text.includes('delta')) project = 'Project Delta'
    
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
  }

  // Fetch manual tasks from backend
  const fetchManualTasks = async (): Promise<Task[]> => {
    try {
      const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/tasks')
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
  }

  // Fetch voice transcriptions from backend
  const fetchVoiceTranscriptions = async (): Promise<Task[]> => {
    try {
      const response = await fetch('http://localhost:8000/transcriptions')
      if (response.ok) {
        const data = await response.json()
        if (data.transcriptions) {
          return data.transcriptions.map((transcription: VoiceTranscription) => 
            convertVoiceToTask(transcription)
          )
        }
      }
    } catch (error) {
      console.error('Error fetching voice transcriptions:', error)
    }
    return []
  }

  // Fetch all tasks (both manual and voice)
  const fetchTasks = async () => {
    setIsLoading(true)
    try {
      const [manualTasks, voiceTasks] = await Promise.all([
        fetchManualTasks(),
        fetchVoiceTranscriptions()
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

    if (filters.source !== 'All') {
      filtered = filtered.filter(task => task.source === filters.source)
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
      const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/tasks', {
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
  }

  // Update task (only for manual tasks)
  const updateTask = async (data: TaskFormData) => {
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
  }

  // Update task status
  const updateTaskStatus = async (taskId: number | string, newStatus: 'In Progress' | 'Completed') => {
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
  }

  // Delete task
  const deleteTask = async (taskId: number | string) => {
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
    
    // Computed values
    availableProjects: Array.from(new Set([
      'Project Alpha', 'Project Beta', 'Project Gamma', 'Project Delta', 'General',
      ...tasks.map(task => task.project)
    ]))
  }
} 