export const projects = {
  header: {
    title: 'Projects',
    subtitle: 'Manage your projects, track progress, and monitor budgets',
  },

  loading: 'Loading projects...',
  invalidProjectId: 'Invalid project ID',

  buttons: {
    addNewProject: 'Add New Project',
    tryAgain: 'Try Again',
    retry: 'Retry',
    add: 'Add',
    cancel: 'Cancel',
    createProject: 'Create Project',
    updateProject: 'Update Project',
    refresh: 'Refresh',
    addTask: 'Add Task',
    backToProjects: 'Back to Projects',
  },

  dialogs: {
    createTitle: 'Create New Project',
    createDescription: 'Fill in the project details below. All fields are required.',
    editTitle: 'Edit Project',
    editDescription: 'Update the project details below.',
    deleteTitle: 'Delete Project',
    deleteDescription: 'Are you sure you want to delete this project? This action cannot be undone.',
    deleteConfirm: 'Delete',
  },

  errors: {
    loadingTitle: 'Error Loading Projects',
    loadFailed: 'Failed to load tasks. Please try again.',
  },

  filters: {
    status: 'Status:',
    client: 'Client:',
    allProjects: 'All Projects',
    inProgress: 'In Progress',
    completed: 'Completed',
    allClients: 'All Clients',
    projectCount: '{filtered} of {total} projects',
  },

  form: {
    projectName: 'Project Name',
    projectNamePlaceholder: 'Enter project name',
    budgetHours: 'Budget Hours',
    budgetHoursPlaceholder: 'Total hours budgeted',
    client: 'Client',
    clientPlaceholder: 'Client name',
    hourlyRate: 'Hourly Rate ($)',
    hourlyRatePlaceholder: 'Rate per hour',
    team: 'Team',
    teamPlaceholder: 'Select a team',
    status: 'Status',
    statusPlaceholder: 'Select status',
    tasks: 'Tasks',
    taskPlaceholder: 'Select a task',
    noTasksAdded: 'No tasks added yet',
    clickToRemove: 'Click to remove task',
  },

  table: {
    project: 'Project',
    status: 'Status',
    team: 'Team',
    client: 'Client',
    time: 'Time',
    budget: 'Budget',
    rate: 'Rate',
    tasks: 'Tasks',
    lastActivity: 'Last Activity',
    actions: 'Actions',
    used: 'used',
    of: 'of',
    noProjects: 'No projects found',
    noTasks: 'No tasks',
    markAsCompleted: 'Click to mark as completed',
    markAsInProgress: 'Click to mark as in-progress',
    taskPlanning: 'Task Planning',
  },

  planning: {
    title: '{projectName} - Task Planning',
    subtitle: 'Break down work into tasks and subtasks, set estimates, and manage dependencies',
    projectAttachments: 'Project Attachments',

    stats: {
      totalTasks: 'Total Tasks',
      completed: 'Completed',
      estimatedHours: 'Estimated Hours',
      loggedHours: 'Logged Hours',
    },

    taskList: {
      task: 'Task',
      status: 'Status',
      estimated: 'Est.',
      logged: 'Logged',
      assignee: 'Assignee',
      actions: 'Actions',
    },

    empty: 'No tasks yet. Click "Add Task" to create your first task.',
    loadingTasks: 'Loading tasks...',
  },

  taskEditor: {
    createTitle: 'Create Task',
    editTitle: 'Edit Task',
    createDescription: 'Add a new task with estimates and dependencies',
    editDescription: 'Update task details, status, and dependencies',
    saving: 'Saving...',
    saveChanges: 'Save Changes',
    createTask: 'Create Task',
    cancel: 'Cancel',
    attachments: 'Attachments',
    taskFiles: 'Task Files',
  },

  taskFields: {
    titleLabel: 'Task Title *',
    titlePlaceholder: 'Enter task title',
    descriptionLabel: 'Description',
    descriptionPlaceholder: 'Enter task description (optional)',
    statusLabel: 'Status',
    startDateLabel: 'Start Date',
    endDateLabel: 'End Date',
    estimatedHoursLabel: 'Estimated Hours',
    assigneeLabel: 'Assignee',
    assigneePlaceholder: 'Enter assignee name',
  },

  taskStatus: {
    todo: 'To Do',
    inProgress: 'In Progress',
    done: 'Done',
    blocked: 'Blocked',
  },

  taskRow: {
    addSubtask: 'Add subtask',
    editTask: 'Edit task',
    deleteTask: 'Delete task',
    atRisk: 'At Risk',
    scheduleAtRisk: 'Schedule at risk',
    dependsOn: 'Depends on: {tasks}',
    deleteTitle: 'Delete Task',
    deleteHasChildren: 'This task has subtasks. Delete subtasks first before deleting this task.',
    deleteConfirm: 'Are you sure you want to delete "{taskName}"? This action cannot be undone.',
  },

  dependencies: {
    label: 'Dependencies (This task depends on:)',
    description: 'Select tasks that must be completed before this task can start',
    noTasksAvailable: 'No other tasks available for dependencies',
    ends: 'ends {date}',
    dependentTasks: 'Tasks depending on this task:',
  },

  messages: {
    taskUpdated: 'Task updated',
    taskCreated: 'Task created',
    taskDeleted: 'Task deleted',
    saveFailed: 'Failed to save task',
    deleteFailed: 'Failed to delete task',
  },
}
