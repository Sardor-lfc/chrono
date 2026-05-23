export const kanban = {
  header: {
    title: 'Kanban Board',
    subtitle: 'Drag and drop tasks between columns to update their status.',
  },

  loading: {
    general: 'Loading...',
    projects: 'Loading projects...',
  },

  auth: {
    loginRequired: 'Please log in to access the Kanban board.',
    goToLogin: 'Go to Login',
  },

  project: {
    select: 'Select a project',
    noProjects: 'No projects found',
    noProjectsHint: 'No projects found. Create a project first.',
    selectToView: 'Select a project to view its Kanban board.',
  },

  board: {
    taskCount: '{count} task',
    taskCountPlural: '{count} tasks',
    addTask: 'Add Task',
  },

  columns: {
    todo: 'To Do',
    inProgress: 'In Progress',
    blocked: 'Blocked',
    done: 'Done',
  },

  card: {
    edit: 'Edit',
    delete: 'Delete',
    atRisk: 'At risk',
    subtask: '{count} subtask',
    subtaskPlural: '{count} subtasks',
    dependsOn: 'Depends on {count} task(s)',
    dep: 'dep',
  },

  column: {
    noTasks: 'No tasks',
    dropHere: 'Drop here',
  },

  modal: {
    newTask: 'New Task',
    editTask: 'Edit Task',
    titleLabel: 'Title *',
    titlePlaceholder: 'Task title',
    descriptionLabel: 'Description',
    descriptionPlaceholder: 'Optional description',
    statusLabel: 'Status',
    estimatedHoursLabel: 'Estimated Hours',
    assigneeLabel: 'Assignee',
    assigneePlaceholder: "Who's working on this?",
    startDateLabel: 'Start Date',
    dueDateLabel: 'Due Date',
    cancel: 'Cancel',
    create: 'Create',
    update: 'Update',
    saving: 'Saving...',
  },

  messages: {
    taskMoved: 'Task moved to {column}',
    statusUpdated: 'Status updated',
    taskCreated: 'Task created',
    taskUpdated: 'Task updated',
    taskDeleted: 'Task deleted',
    updateFailed: 'Failed to update task status',
    statusUpdateFailed: 'Failed to update status',
    createFailed: 'Failed to create task',
    updateTaskFailed: 'Failed to update task',
    deleteFailed: 'Failed to delete task. It may have subtasks or dependencies.',
    deleteConfirm: 'Are you sure you want to delete this task?',
  },
}
