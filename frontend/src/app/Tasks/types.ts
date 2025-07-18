export interface Task {
  id: number
  taskName: string
  hoursToSpend: number
  budgetHours: number
  project: string
  team: string
  status: 'In Progress' | 'Completed'
  description: string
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
}

export interface TaskDialogState {
  isCreateOpen: boolean
  isEditOpen: boolean
  isDeleteOpen: boolean
  selectedTask: Task | null
} 