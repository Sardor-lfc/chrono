export interface Task {
  id: number | string
  taskName: string
  hoursToSpend: number
  budgetHours: number
  project: string
  team: string
  status: 'In Progress' | 'Completed'
  description: string
  source: 'manual' | 'voice'
  timestamp?: string
  originalTranscription?: string
}

export interface TaskFormData {
  taskName: string
  hoursToSpend: number
  budgetHours: number
  project: string
  team: string
  description: string
}

export interface TaskFilters {
  status: string
  project: string
  source: string
}

export interface TaskDialogState {
  isCreateOpen: boolean
  isEditOpen: boolean
  isDeleteOpen: boolean
  selectedTask: Task | null
}

export interface VoiceTranscription {
  key: string
  filename: string
  text: string
  timestamp: string
  size: number
} 