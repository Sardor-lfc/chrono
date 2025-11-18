// this is what a task looks like in our system
// can come from manual entry or voice recording
export interface Task {
  id: number | string
  taskName: string
  hoursToSpend: number
  budgetHours: number
  project: string
  team: string
  status: TaskStatus
  description: string
  source: TaskSource
  timestamp?: string
  originalTranscription?: string
}

// data we need when creating or updating a task
export interface TaskFormData {
  taskName: string
  hoursToSpend: number
  budgetHours: number
  project: string
  team: string
  description: string
}

// filter options for the task list
export interface TaskFilters {
  status: string
  project: string
  source: string
}

// keeps track of which dialog is open and what task is selected
export interface TaskDialogState {
  isCreateOpen: boolean
  isEditOpen: boolean
  isDeleteOpen: boolean
  selectedTask: Task | null
}

// voice transcription response from backend
export interface VoiceTranscription {
  key: string
  filename: string
  text: string
  timestamp: string
  size: number
}

// possible status a task can have
export type TaskStatus = 'In Progress' | 'Completed'

// where task came from
export type TaskSource = 'manual' | 'voice'
