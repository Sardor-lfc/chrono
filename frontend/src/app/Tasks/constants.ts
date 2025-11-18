// these are the status values we use for tasks
export const TASK_STATUS = {
  IN_PROGRESS: 'In Progress' as const,
  COMPLETED: 'Completed' as const,
  ALL: 'All' as const,
}

// where the task came from - manual entry or voice
export const TASK_SOURCE = {
  MANUAL: 'manual' as const,
  VOICE: 'voice' as const,
  ALL: 'All' as const,
}

// default filter settings when page loads
export const DEFAULT_FILTERS = {
  status: TASK_STATUS.ALL,
  project: 'All',
  source: TASK_SOURCE.ALL,
}

// validation rules for the form inputs
export const VALIDATION = {
  MIN_HOURS: 0.5,
  HOUR_STEP: 0.5,
  MAX_TEXT_LENGTH: 50,
  MOBILE_TEXT_LENGTH: 100,
}

// team options - maybe we'll fetch this from API later
export const TEAMS = [
  'Frontend Team',
  'Backend Team',
  'DevOps Team',
  'QA Team',
] as const

// messages we show in the UI
export const MESSAGES = {
  NO_TASKS: 'No tasks found',
  NO_TASKS_FILTERED: 'Try adjusting your filters or create a new task',
  NO_TASKS_EMPTY: 'Get started by creating your first task',
  CREATE_TITLE: 'Create New Task',
  CREATE_DESCRIPTION: 'Add a new task to your project. Fill in all the required details.',
  EDIT_TITLE: 'Edit Task',
  EDIT_DESCRIPTION: 'Update the task details. All changes will be saved automatically.',
  DELETE_TITLE: 'Delete Task',
  DELETE_CONFIRM: (taskName: string) => `Are you sure you want to delete "${taskName}"? This action cannot be undone.`,
}

// API urls we need to call
export const API_ENDPOINTS = {
  TASKS: '/api/tasks',
  PROJECTS: '/api/projects?paginated=false',
  TRANSCRIPTIONS: 'http://localhost:8000/transcriptions',
}

// default values when converting voice to task
export const VOICE_TASK_DEFAULTS = {
  PROJECT: 'General',
  HOURS: 1,
  BUFFER_HOURS: 1,
  TEAM: 'Development',
}
