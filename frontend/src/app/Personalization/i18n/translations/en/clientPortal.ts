export const clientPortal = {
  // Header
  header: {
    title: 'Client Portal',
    subtitle: 'Comprehensive client management and project tracking',
    messages: 'Messages',
  },

  // Tab names
  tabs: {
    projects: 'Projects',
    timesheets: 'Timesheets',
    milestones: 'Milestones',
    invoices: 'Invoices',
    expenses: 'Expenses',
    activeClients: 'Active Clients',
    archivedClients: 'Archived Clients',
  },

  // Loading states
  loading: {
    projects: 'Loading projects...',
    timesheets: 'Loading timesheets...',
    milestones: 'Loading milestones...',
    general: 'Loading...',
  },

  // Error messages
  errors: {
    loadingProjects: 'Error Loading Projects',
    loadingTimesheets: 'Error Loading Timesheets',
    loadingMilestones: 'Error Loading Milestones',
  },

  // Projects tab
  projects: {
    progress: 'Progress',
    budget: 'Budget',
    spent: 'Spent',
    nextMilestone: 'Next Milestone',
    team: 'Team',
    viewDetails: 'View Details',
    messageTeam: 'Message Team',
    more: 'more',
  },

  // Timesheets tab
  timesheets: {
    title: 'Timesheet Approvals',
    pending: 'pending',
    addTimesheet: 'Add Timesheet',
    noTimesheets: 'No Timesheets Yet',
    noTimesheetsDesc: 'There are no timesheets to display at the moment.',
    submittedBy: 'Submitted by',
    timeBreakdown: 'Time Breakdown',
    approve: 'Approve',
    addComment: 'Add Comment',
    reject: 'Reject',
    teamDiscussion: 'Team Discussion',
    active: 'Active',
    discussionHint: 'Click "Add Comment" above to open the collaborative comment system for timesheet discussions',
    downloadPdf: 'Download PDF',
    generateInvoice: 'Generate Invoice',
  },

  // Add timesheet form
  addTimesheetForm: {
    title: 'Add New Timesheet',
    description: 'Create a new timesheet for project time tracking',
    week: 'Week',
    weekPlaceholder: 'e.g., Jan 8-14, 2024',
    project: 'Project',
    selectProject: 'Select a project',
    hourlyRate: 'Hourly Rate ($)',
    submittedBy: 'Submitted By',
    timeBreakdown: 'Time Breakdown',
    addEntry: 'Add Entry',
    date: 'Date',
    hours: 'Hours',
    task: 'Task',
    taskPlaceholder: 'Task description',
    totalHours: 'Total Hours:',
    totalAmount: 'Total Amount:',
    cancel: 'Cancel',
    createTimesheet: 'Create Timesheet',
  },

  // Milestones tab
  milestones: {
    title: 'Project Milestones',
    addMilestone: 'Add Milestone',
    editMilestone: 'Edit Milestone',
    deleteMilestone: 'Delete Milestone',
    noMilestones: 'No milestones yet',
    noMilestonesHint: 'Add your first milestone to track progress',
    retry: 'Retry',
    createMilestone: 'Create Milestone',
    saveChanges: 'Save Changes',
    milestoneTitle: 'Title',
    titlePlaceholder: 'e.g., Design Phase Complete',
    milestoneDescription: 'Description',
    descriptionPlaceholder: 'Optional details',
    dueDate: 'Due Date',
    cancel: 'Cancel',
    delete: 'Delete',
    deleteConfirm: 'Are you sure? This cannot be undone.',
    markComplete: 'Mark complete',
    reopen: 'Reopen',
  },

  // Invoices tab
  invoices: {
    title: 'Invoices',
    pendingApproval: 'pending approval',
    total: 'total',
    due: 'Due',
    invoiceItems: 'Invoice Items',
    hours: 'hours',
    viewDetails: 'View Details',
    downloadPdf: 'Download PDF',
    approve: 'Approve',
    discuss: 'Discuss',
    payNow: 'Pay Now',
  },

  // Active clients tab
  activeClients: {
    title: 'Active Client Management',
    subtitle: 'Manage your active clients and track their projects',
    listTitle: 'Active Clients',
    noClients: 'No active clients found. Add your first client to get started.',
  },

  // Archived clients tab
  archivedClients: {
    title: 'Archived Client Management',
    subtitle: 'View and manage your archived clients',
    listTitle: 'Archived Clients',
    noClients: 'No archived clients found. All clients are currently active.',
  },

  // Client stats
  stats: {
    activeClients: 'Active Clients',
    totalRevenue: 'Total Revenue',
    hoursTracked: 'Hours Tracked',
    avgRate: 'Avg. Rate',
  },

  // Client card
  clientCard: {
    unnamedClient: 'Unnamed Client',
    projects: 'Projects:',
    rate: 'Rate:',
    maxHours: 'Max Hours:',
    editClient: 'Edit client',
    archiveClient: 'Archive client',
    restoreClient: 'Restore client',
    deleteClient: 'Delete client',
  },

  // Add client form
  addClientForm: {
    addNewClient: 'Add New Client',
    clientName: 'Client Name',
    clientNamePlaceholder: 'Enter client name',
    maxHours: 'Maximum Hours',
    hourlyRate: 'Hourly Rate ($)',
    projects: 'Projects',
    selectProjects: 'Select projects',
    available: 'available',
    noProjects: 'No projects available',
    assignTeam: 'Assign Team',
    selectTeam: 'Select a team',
    cancel: 'Cancel',
    createClient: 'Create Client',
  },

  // Edit client form
  editClientForm: {
    title: 'Edit Client',
    clientName: 'Client Name',
    clientNamePlaceholder: 'Enter client name',
    maxHours: 'Maximum Hours',
    hourlyRate: 'Hourly Rate ($)',
    projects: 'Projects',
    selectProjects: 'Select projects',
    available: 'available',
    noProjects: 'No projects available',
    assignTeam: 'Assign Team',
    selectTeam: 'Select a team',
    cancel: 'Cancel',
    updateClient: 'Update Client',
  },

  // Confirmation dialog
  confirmDialog: {
    deleteClient: 'Delete Client',
    client: 'Client:',
    cancel: 'Cancel',
  },

  // Comment system modal
  commentModal: {
    timesheetDiscussion: 'Timesheet Discussion',
    invoiceDiscussion: 'Invoice Discussion',
    projectTeamChat: 'Project Team Chat',
  },
}
