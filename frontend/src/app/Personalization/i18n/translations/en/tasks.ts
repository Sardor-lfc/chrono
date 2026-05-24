export const tasks = {
  header: {
    title: 'Task Management',
    subtitle: 'Manage and track your project tasks',
  },

  buttons: {
    addNewTask: 'Add New Task',
    addFirstTask: 'Add Your First Task',
    refresh: 'Refresh',
    createTask: 'Create Task',
    updateTask: 'Update Task',
    cancel: 'Cancel',
    deleteTask: 'Delete Task',
    creating: 'Creating...',
    updating: 'Updating...',
  },

  labels: {
    taskName: 'Task Name',
    hoursToSpend: 'Hours to Spend',
    budgetHours: 'Budget Hours',
    project: 'Project',
    team: 'Team',
    description: 'Description',
    status: 'Status',
    source: 'Source',
    filters: 'Filters:',
    actions: 'Actions',
  },

  tableHeaders: {
    taskName: 'Task Name',
    project: 'Project',
    team: 'Team',
    hours: 'Hours (Plan/Budget)',
    status: 'Status',
    actions: 'Actions',
  },

  status: {
    all: 'All Status',
    inProgress: 'In Progress',
    completed: 'Completed',
  },

  source: {
    all: 'All Sources',
    manual: 'Manual Entry',
    voice: 'Voice Entry',
  },

  project: {
    all: 'All Projects',
  },

  placeholders: {
    taskName: 'Enter task name',
    selectProject: 'Select project',
    selectTeam: 'Select team',
    hours: '0.0',
    description: 'Enter task description...',
  },

  messages: {
    noTasks: 'No tasks found',
    noTasksFiltered: 'Try adjusting your filters or create a new task',
    noTasksEmpty: 'Get started by creating your first task',
    tasksCount: '{filtered} of {total} tasks',
  },

  dialogs: {
    createTitle: 'Create New Task',
    createDescription: 'Add a new task to your project. Fill in all the required details.',
    editTitle: 'Edit Task',
    editDescription: 'Update the task details. All changes will be saved automatically.',
    deleteTitle: 'Delete Task',
    deleteConfirm: 'Are you sure you want to delete "{taskName}"? This action cannot be undone.',
  },

  validation: {
    taskNameRequired: 'Task name is required',
    hoursRequired: '{field} is required',
    minimumHours: 'Minimum {min} hours',
  },

  actions: {
    markComplete: 'Mark Complete',
    markInProgress: 'Mark In Progress',
    complete: 'Complete',
    inProgress: 'In Progress',
    editTask: 'Edit Task',
    cannotEditVoice: 'Cannot edit voice transcription',
    deleteTask: 'Delete Task',
  },

  sourceTooltips: {
    voice: 'Voice Entry',
    manual: 'Manual Entry',
  },
}
