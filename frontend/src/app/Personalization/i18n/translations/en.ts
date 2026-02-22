export const en = {
  // Home page / Calendar
  home: {
    calendar: {
      views: {
        day: 'Day',
        week: 'Week',
        month: 'Month',
        gantt: 'Gantt',
      },
      today: 'Today',
      exportPdf: 'Export PDF',
      prevPeriod: 'Go to previous period',
      nextPeriod: 'Go to next period',
      jumpToToday: "Jump to today's date",
      switchToView: 'Switch to {view} view',
      exportCalendar: 'Export calendar to PDF',
    },

    tabs: {
      activity: 'Activity',
      clients: 'Clients',
      projects: 'Projects',
      tasks: 'Tasks',
      sessions: 'Sessions',
    },

    menu: {
      addActivity: 'Add Activity',
      addClientMeeting: 'Add Client Meeting',
      newClientCall: 'New Client Call',
      addProjectTask: 'Add Project Task',
      projectReview: 'Project Review',
      addTask: 'Add Task',
      quickTask: 'Quick Task',
      addSession: 'Add Session',
      addPlannedSession: 'Add Planned Session',
      addPlanSchedule: 'Add Plan Schedule',
      refreshSchedule: 'Refresh Schedule',
      clearSchedule: 'Clear Schedule',
    },

    forms: {
      common: {
        date: 'Date',
        startTime: 'Start Time',
        endTime: 'End Time',
        description: 'Description',
        cancel: 'Cancel',
        loading: 'Loading...',
        selectOption: 'Select an option',
      },

      activity: {
        addTitle: 'Add Activity',
        editTitle: 'Edit Activity',
        addButton: 'Add Activity',
        updateButton: 'Update Activity',
        whatToDo: 'What are you going to do?',
        selectCategory: 'Select a category',
        customActivity: 'Custom activity (optional)',
      },

      session: {
        addTitle: 'Add Session',
        editTitle: 'Edit Session',
        addButton: 'Add Session',
        updateButton: 'Update Session',
        sessionType: 'Session Type',
        selectSessionType: 'Select a session type',
        customSessionType: 'Custom session type (optional)',
      },

      client: {
        addTitle: 'Add Client Entry',
        editTitle: 'Edit Client Entry',
        addButton: 'Add Client Entry',
        updateButton: 'Update Client Entry',
        client: 'Client',
        selectClient: 'Select a client',
        customClient: 'Custom client name (optional)',
        descriptionPlaceholder: 'Describe the client meeting or call...',
      },

      project: {
        addTitle: 'Add Project Entry',
        editTitle: 'Edit Project Entry',
        addButton: 'Add Project Entry',
        updateButton: 'Update Project Entry',
        project: 'Project',
        selectProject: 'Select a project',
        customProject: 'Custom project name (optional)',
        descriptionPlaceholder: 'Describe the project task or activity...',
      },

      task: {
        addTitle: 'Add Task Entry',
        editTitle: 'Edit Task Entry',
        addButton: 'Add Task Entry',
        updateButton: 'Update Task Entry',
        task: 'Task',
        selectTask: 'Select a task',
        customTask: 'Custom task name (optional)',
        hoursToSpend: 'Hours to Spend',
        budgetHours: 'Budget Hours',
        team: 'Team',
        teamPlaceholder: 'Team name...',
        status: 'Status',
        selectStatus: 'Select status',
        descriptionPlaceholder: 'Describe the task details...',
      },

      plannedSession: {
        title: 'Add Planned Session',
        sessionTitle: 'Title',
        titlePlaceholder: 'Enter session title...',
        addButton: 'Add Planned Session',
      },

      planSchedule: {
        title: 'Add Plan Schedule',
        scheduleDescription: 'Schedule Description',
        descriptionPlaceholder: 'Describe your schedule plan...',
        addButton: 'Add Plan Schedule',
      },

      status: {
        pending: 'Pending',
        inProgress: 'In Progress',
        completed: 'Completed',
        onHold: 'On Hold',
        cancelled: 'Cancelled',
        notStarted: 'Not Started',
      },
    },

    modals: {
      confirm: 'Confirm',
      cancel: 'Cancel',
      delete: 'Delete',
      deleteEvent: 'Delete Event',
      deleteConfirmMessage: 'Are you sure you want to delete this {eventType}? This action cannot be undone.',
      deleted: 'Deleted',
      deleteSuccess: '{eventType} has been deleted successfully',
      error: 'Error',
      deleteFailed: 'Failed to delete {eventType}',
      ok: 'OK',
      operationSuccess: 'Operation completed successfully!',
      savedAt: 'Saved at:',
      id: 'ID:',
    },

    pdf: {
      generateReport: 'Generate PDF Report',
      generateDescription: 'Generate a comprehensive PDF report of your activities.',
      activitiesCount: 'Activities: {count}',
      clientsCount: 'Client Entries: {count}',
      projectsCount: 'Project Entries: {count}',
      tasksCount: 'Task Entries: {count}',
      sessionsCount: 'Sessions: {count}',
      generating: 'Generating...',
      generate: 'Generate Report',
      reportTitle: 'Activity Report',
      generatedOn: 'Generated on: {date}',
      summary: 'Summary',
      totalActivities: 'Total Activities: {count}',
      totalClients: 'Total Clients: {count}',
      totalProjects: 'Total Projects: {count}',
      totalTasks: 'Total Tasks: {count}',
      totalSessions: 'Total Sessions: {count}',
      sections: {
        activities: 'Activities',
        clientEntries: 'Client Entries',
        projectEntries: 'Project Entries',
        taskEntries: 'Task Entries',
        sessions: 'Sessions',
      },
      columns: {
        activity: 'Activity',
        project: 'Project',
        startTime: 'Start Time',
        endTime: 'End Time',
        duration: 'Duration',
        clientName: 'Client Name',
        maxHours: 'Max Hours',
        hourlyRate: 'Hourly Rate',
        team: 'Team',
        status: 'Status',
        projectName: 'Project Name',
        client: 'Client',
        budget: 'Budget',
        timeSpent: 'Time Spent',
        taskName: 'Task Name',
        budgetHours: 'Budget Hours',
      },
      success: 'PDF report generated successfully.',
      failed: 'Failed to generate PDF report. Please try again.',
    },

    calendarView: {
      eventsCount: '{count} event',
      eventsCountPlural: '{count} events',
      noEvents: 'No events for this day',
      untitled: 'Untitled',
      event: 'event',
    },

    gantt: {
      timeline: 'Timeline',
      itemsCount: '{count} items',
      today: 'Today',
      filters: 'Filters',
      searchPlaceholder: 'Search items...',
      groupByType: 'Group by Type',
      groupByProject: 'Group by Project',
      groupByDate: 'Group by Date',
      show: 'Show:',
      details: 'Details',
      date: 'Date',
      time: 'Time',
      duration: 'Duration',
      project: 'Project',
      status: 'Status',
      description: 'Description',
      timeRange: {
        oneDay: '1 Day',
        oneWeek: '1 Week',
        oneMonth: '1 Month',
      },
      rowHeight: {
        compact: 'Compact',
        normal: 'Normal',
        wide: 'Wide',
        extraWide: 'Extra Wide',
      },
    },
  },

  // Sidebar navigation
  sidebar: {
    home: 'Home',
    dashboard: 'Dashboard',
    projects: 'Projects',
    kanban: 'Kanban',
    tasks: 'Tasks',
    team: 'Team',
    analytics: 'Analytics',
    voiceEntry: 'Voice Entry',
    aiCopilot: 'AI Cortex',
    wellness: 'Wellness',
    clientPortal: 'Client Portal',
    gamification: 'Gamification',
    personalization: 'Personalization',
    settings: 'Settings',
    timeIntelligence: 'Time Intelligence',
  },

  // Tab labels
  tabs: {
    themes: 'Themes',
    accessibility: 'Accessibility',
    shortcuts: 'Shortcuts',
    insights: 'Insights',
    language: 'Language',
  },

  // Headers
  headers: {
    themeCustomization: 'Theme Customization',
    accessibilityFeatures: 'Accessibility Features',
    keyboardShortcuts: 'Keyboard Shortcuts',
    productivityInsights: 'Productivity Insights & Coaching',
    languageLocalization: 'Language & Localization',
    additionalThemeSettings: 'Additional Theme Settings',
    regionalSettings: 'Regional Settings',
    translationStatus: 'Translation Status',
    selectLanguage: 'Select Language',
    quickActions: 'Quick Actions',
    performanceTrends: 'Performance Trends',
    weeklyGoals: 'Weekly Goals',
    keyboardNavigationTips: 'Keyboard Navigation Tips',
    generalNavigation: 'General Navigation',
    advancedTips: 'Advanced Tips',
  },

  // Buttons
  buttons: {
    on: 'On',
    off: 'Off',
    enabled: 'Enabled',
    enable: 'Enable',
    customize: 'Customize',
    apply: 'Apply Suggestion',
    learnMore: 'Learn More',
    dismiss: 'Dismiss',
    createTheme: 'Create Custom Theme',
    resetDefault: 'Reset to Default',
    advancedSettings: 'Advanced Settings',
    exportShortcuts: 'Export Shortcuts',
    resetAll: 'Reset All',
    insightSettings: 'Insight Settings',
    increaseTextSize: 'Increase Text Size',
    highContrast: 'High Contrast',
    reduceMotion: 'Reduce Motion',
  },

  // Labels
  labels: {
    animations: 'Animations',
    animationsDesc: 'Enable smooth transitions',
    soundEffects: 'Sound Effects',
    soundDesc: 'Audio feedback for actions',
    fontSize: 'Font Size',
    dateFormat: 'Date Format',
    timeFormat: 'Time Format',
    currency: 'Currency',
    current: 'Current',
    interfaceTranslation: 'Interface Translation',
    helpDocumentation: 'Help Documentation',
    emailTemplates: 'Email Templates',
    primary: 'Primary',
    secondary: 'Secondary',
    accent: 'Accent',
    focusScore: 'Focus Score',
    timeManagement: 'Time Management',
    workLifeBalance: 'Work-Life Balance',
    done: 'Done',
    inProgress: 'In Progress',
    pending: 'Pending',
  },

  // Messages
  messages: {
    translationNote: 'Some features may display in English until translation is complete.',
    chooseLanguage: 'Choose your preferred language for the interface',
    commonAccessibilityAdjustments: 'Common accessibility adjustments',
  },

  // Shortcut categories
  shortcutCategories: {
    navigation: 'Navigation Shortcuts',
    actions: 'Actions Shortcuts',
    editing: 'Editing Shortcuts',
    views: 'Views Shortcuts',
  },

  // Weekly goals
  weeklyGoals: {
    completeFocusedWork: 'Complete 40 hours of focused work',
    takeBreaks: 'Take breaks every 90 minutes',
    limitMeetings: 'Limit meetings to 4 hours/day',
  },

  // Navigation tips
  navigationTips: {
    useTab: 'Use Tab to move between elements',
    useShiftTab: 'Use Shift+Tab to move backwards',
    useEnterSpace: 'Use Enter or Space to activate buttons',
    useEscape: 'Use Escape to close dialogs',
    holdCtrl: 'Hold Ctrl for multiple selections',
    useArrowKeys: 'Use arrow keys in lists and menus',
    typeToSearch: 'Type to search in dropdown menus',
    useF6: 'Use F6 to cycle between page sections',
  },

  // Impact levels
  impact: {
    low: 'Low Impact',
    medium: 'Medium Impact',
    high: 'High Impact',
  },

  // Toast messages
  toasts: {
    themeDeleted: 'Theme deleted successfully',
    themeDeletedDesc: 'has been removed from your themes.',
    cannotDeleteLast: 'Cannot delete the last theme!',
    cannotDeleteLastDesc: 'You must have at least one theme available.',
    cannotDeleteActive: 'Cannot delete active theme',
    cannotDeleteActiveDesc: 'Please select a different theme first before deleting this one.',
    themeCreated: 'Theme created successfully',
    themeCreatedDesc: 'has been added to your themes.',
    themesReset: 'Themes reset successfully',
    themesResetDesc: 'All custom themes have been removed and defaults restored.',
    preferenceSaved: 'Theme preference saved',
    preferenceFailed: 'Failed to save theme preference',
    loadFailed: 'Failed to load theme preferences',
    createFailed: 'Failed to create theme',
    deleteFailed: 'Failed to delete theme',
    loginRequired: 'Please log in to create custom themes',
    tryAgainLater: 'Please try again later.',
  },

  // Client Portal
  clientPortal: {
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
  },

  // Team Dashboard page
  teamDashboard: {
    header: {
      title: 'Team Dashboard',
      subtitle: 'Real-time collaboration and workload insights',
      overview: 'Overview',
    },

    stats: {
      totalHoursToday: 'Total Hours Today',
      activeProjects: 'Active Projects',
      teamEfficiency: 'Team Efficiency',
    },

    activeProjects: {
      title: 'Active Projects',
      progress: 'Progress',
    },

    teamStatus: {
      title: 'Team Status',
      subtitle: 'Live view of what everyone is working on',
      loading: 'Loading team members...',
      noMembers: 'No team members yet',
      addFirstMember: 'Add your first team member to get started',
    },

    memberCard: {
      noEmail: 'No email',
      noTask: 'No current task',
      unknown: 'Unknown',
      lastSeen: 'Last seen',
      capacity: 'capacity',
      added: 'Added',
    },

    addMember: {
      button: 'Add Team Member',
      title: 'Add New Team Member',
      firstName: 'First Name',
      email: 'Email',
      teamOfWork: 'Team of Work',
      customTeamOfWork: 'Custom Team of Work',
      selectTeamOfWork: 'Select team of work',
      enterFirstName: 'Enter first name',
      enterEmail: 'Enter email address',
      enterCustomTeam: 'Enter custom team of work',
      cancel: 'Cancel',
      adding: 'Adding...',
      addMember: 'Add Member',
    },

    editMember: {
      title: 'Edit Team Member',
      currentTask: 'Current Task',
      hoursToday: 'Hours Today',
      workload: 'Workload (%)',
      status: 'Status',
      selectStatus: 'Select status',
      enterCurrentTask: 'Enter current task',
      cancel: 'Cancel',
      updating: 'Updating...',
      updateMember: 'Update Member',
    },

    deleteMember: {
      title: 'Delete Team Member',
      description: 'Are you sure you want to delete',
      descriptionSuffix: '? This action cannot be undone.',
      warningTitle: 'This will permanently delete:',
      warningData: 'All associated data and history',
      warningUndo: 'This action cannot be undone',
      cancel: 'Cancel',
      deleting: 'Deleting...',
      delete: 'Delete Member',
    },

    teams: {
      backend: 'Backend Developer',
      frontend: 'Frontend Developer',
      productManager: 'Product Manager',
      design: 'UI/UX Designer',
      devops: 'DevOps Engineer',
      qa: 'Quality Assurance',
      other: 'Other',
    },

    statuses: {
      active: 'Active',
      break: 'Break',
      offline: 'Offline',
    },

    messages: {
      memberAdded: 'Team member added successfully!',
      memberUpdated: 'Team member updated successfully!',
      memberDeleted: 'Team member deleted successfully!',
      requiredFields: 'Please fill in all required fields',
      invalidEmail: 'Please enter a valid email address',
      addFailed: 'Failed to add team member. Please try again.',
      updateFailed: 'Failed to update team member. Please try again.',
      deleteFailed: 'Failed to delete team member. Please try again.',
    },
  },

  // Advanced Analytics page
  advancedAnalytics: {
    // Page header
    header: {
      title: 'Business Analytics Dashboard',
      subtitle: 'See how profitable your projects are and where your team spends time. All data comes directly from your project management system.',
      exportReport: 'Export Report',
    },

    // Time range options
    timeRange: {
      week: 'This Week',
      month: 'This Month',
      quarter: 'This Quarter',
      year: 'This Year',
    },

    // Metrics cards
    metrics: {
      totalProjects: 'Total Projects',
      currentlyActive: 'currently active',
      totalHoursWorked: 'Total Hours Worked',
      acrossAllProjects: 'Across all projects',
      avgHourlyRate: 'Average Hourly Rate',
      perHour: 'Per hour',
      totalProfit: 'Total Profit',
      profitMargin: 'profit margin',
    },

    // Project overview card
    projectOverview: {
      title: 'Project Status Summary',
      subtitle: 'Quick overview of all project statuses',
      completedProjects: 'Completed Projects',
      activeProjects: 'Active Projects',
      totalProjects: 'Total Projects',
      completionRate: 'Completion Rate',
      projectsFinished: 'out of {total} projects finished',
      quickInsight: 'Quick Insight',
      // Insight messages
      noProjects: 'No projects created yet. Start by adding your first project!',
      highCompletion: 'Great job! Most projects are completed. Team is performing well.',
      halfDone: 'Good progress. About half of projects are done. Keep up the momentum!',
      manyActive: 'Many active projects. Consider focusing on completing current ones before starting new ones.',
      gettingStarted: 'Getting started with projects. Focus on steady completion rates.',
    },

    // Project card
    projectCard: {
      client: 'Client:',
      finished: 'Finished',
      active: 'Active',
      profit: 'profit',
      plannedIncome: 'Planned Income:',
      actualCost: 'Actual Cost:',
      profitLoss: 'Profit/Loss:',
      timeUsed: 'Time Used:',
      of: 'of',
      hourlyRate: 'Hourly rate:',
    },

    // Profitability analysis
    profitability: {
      title: 'Individual Project Performance',
      description: 'Each project shows how much money we planned to make vs. how much we actually spent. Look for green margins (good profit) and red margins (need attention).',
      loading: 'Loading project financial data...',
      errorPrefix: 'Unable to load project data:',
      noData: 'No project data available yet',
      noDataHint: 'Create some projects to see financial analysis',
    },

    // Time categories
    timeCategories: {
      title: 'How Time Is Spent',
      loading: 'Loading time breakdown...',
      noData: 'No time tracking data available',
      noDataHint: 'Start tracking time to see how work hours are distributed',
      analysis: 'Time Analysis',
      viewReport: 'View Detailed Time Report',
      startTracking: 'Start Time Tracking',
    },

    // Budget status (used in utils)
    budget: {
      noBudget: 'No budget set',
      overBudget: 'over time budget',
      underBudget: 'under time budget',
    },

    // Time analysis insights (used in utils)
    insights: {
      highMeetingTime: 'High meeting time ({percentage}%). Consider if all meetings are necessary.',
      focusedOnCategory: 'Most time spent on {category} ({percentage}%). Good focus if this aligns with priorities.',
      wellBalanced: 'Well-balanced time distribution across different activities.',
    },
  },

  // Tasks page
  tasks: {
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
  },

  // Kanban page
  kanban: {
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
  },

  // Projects page
  projects: {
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
  },

  // Dashboard page
  dashboard: {
    header: {
      title: 'Dashboard',
      subtitle: 'Track your productivity and time allocation',
    },

    periods: {
      today: 'Today',
      week: 'Week',
      month: 'Month',
    },

    metrics: {
      todayFocus: "Today's Focus",
      totalWork: 'Total Work',
      efficiency: 'Efficiency',
      weeklyFocus: 'Weekly Focus',
    },

    charts: {
      timeDistribution: 'Time Distribution',
      weeklyProgress: 'Weekly Progress',
      clientDistribution: 'Client Distribution',
      productivityTrends: 'Productivity Trends',
    },

    quickActions: {
      title: 'Quick Actions',
      startTimer: 'Start Timer',
      startTimerDesc: 'Begin tracking time',
      viewReports: 'View Reports',
      viewReportsDesc: 'Detailed analytics',
      settings: 'Settings',
      settingsDesc: 'Configure tracking',
    },

    messages: {
      loadingWeekly: 'Loading weekly data...',
      loadingProductivity: 'Loading productivity data...',
      loadingClient: 'Loading client data...',
      noClientData: 'No client data available',
      errorPrefix: 'Error: ',
      retry: 'Retry',
      unableToLoad: 'Unable to load weekly summary',
    },

    chartLabels: {
      workTime: 'Work Time (hrs)',
      freeTime: 'Free Time (hrs)',
      focusHours: 'Focus Hours',
      unfocusedHours: 'Unfocused Hours',
      hoursByClient: 'Hours by Client',
      maxHoursByClient: 'Max Hours by Client',
    },

    weeklySummary: {
      title: 'Weekly Summary',
      aiPowered: 'AI Powered',
      totalHours: 'Total Hours',
      focusTime: 'Focus Time',
      meetings: 'Meetings',
      ofTotal: 'of total',
      vsLastWeek: 'vs last week',

      stats: {
        totalHours: 'Total Hours',
        focusTime: 'Focus Time',
        efficiency: 'Efficiency',
        meetings: 'Meetings',
      },

      timeByProject: 'Time by Project',
      dailyHours: 'Daily Hours',
      metTarget: 'Met 8h target',
      belowTarget: 'Below target',

      productivityPatterns: 'Your Productivity Patterns',
      peak: 'Peak',
      good: 'Good',
      low: 'Low',

      aiInsights: 'AI Insights',
      aiGenerated: 'AI Generated',

      achievements: 'Achievements This Week',
      rarity: {
        common: 'common',
        rare: 'rare',
        epic: 'epic',
        legendary: 'legendary',
      },

      streak: {
        title: 'Your Streak',
        streakType: 'streak',
        longest: 'Longest',
        days: 'days',
        daysThisWeek: 'days this week',
      },

      teamComparison: {
        title: 'Team Comparison',
        hours: 'Hours',
        efficiency: 'Efficiency',
        aboveAvg: 'above avg',
        belowAvg: 'below avg',
      },
    },
  },

  // Settings page
  settings: {
    // Page header
    title: 'Settings',
    subtitle: 'Manage your account preferences and application settings',
    export: 'Export',
    import: 'Import',

    // Tab labels
    tabs: {
      profile: 'Profile',
      security: 'Security',
      notifications: 'Notifications',
      billing: 'Billing',
      dataPrivacy: 'Data & Privacy',
    },

    // Profile settings
    profile: {
      loading: 'Loading profile...',
      authRequired: 'Authentication Required',
      authRequiredDesc: 'You need to be logged in to view and edit your profile settings.',
      signIn: 'Sign In',
      errorLoading: 'Error Loading Profile',
      tryAgain: 'Try Again',
      profileInfo: 'Profile Information',
      fullName: 'Full Name',
      email: 'Email Address',
      jobTitle: 'Job Title',
      jobTitlePlaceholder: 'e.g. Software Engineer',
      company: 'Company',
      companyPlaceholder: 'e.g. Tech Corp Inc.',
      phone: 'Phone Number',
      phonePlaceholder: '+1 (555) 123-4567',
      joinedDate: 'Joined Date',
      timezone: 'Timezone',
      bio: 'Bio',
      bioPlaceholder: 'Tell us about yourself...',
      saveChanges: 'Save Changes',
      saving: 'Saving...',
      joined: 'Joined',
      noJobTitle: 'No job title set',
    },

    // Security settings
    security: {
      title: 'Security Settings',
      twoFactor: 'Two-Factor Authentication',
      twoFactorDesc: 'Add an extra layer of security',
      setupTwoFactor: 'Setup Two-Factor Authentication',
      scanQrCode: 'Scan this QR code:',
      enterSecretManually: 'Or enter this secret manually:',
      enterCode: 'Enter 6-digit code',
      verify: 'Verify',
      verifying: 'Verifying...',
      twoFactorDisabled: 'Two-factor authentication disabled.',
      scanToFinish: 'Scan the QR code and verify to finish setup.',
      twoFactorEnabled: 'Two-factor authentication enabled.',
      enterCodeFromApp: 'Enter the 6-digit code from your authenticator app.',
      invalidCode: 'Invalid code',
      passwordOptions: 'Password & Security Options',
      loginAlerts: 'Login Alerts',
      loginAlertsDesc: 'Get notified of new logins',
      trustDevice: 'Trust This Device',
      trustDeviceDesc: 'Skip 2FA on this device',
      password: 'Password',
      lastChanged: 'Last changed:',
      changePassword: 'Change Password',
      currentPassword: 'Current Password',
      currentPasswordPlaceholder: 'Enter your current password',
      newPassword: 'New Password',
      newPasswordPlaceholder: 'Enter your new password',
      confirmPassword: 'Confirm New Password',
      confirmPasswordPlaceholder: 'Confirm your new password',
      allFieldsRequired: 'All fields are required',
      passwordsNotMatch: 'New passwords do not match',
      passwordTooWeak: 'Password is too weak. Please meet at least 3 requirements.',
      changingPassword: 'Changing Password...',
      cancel: 'Cancel',
      activeSessions: 'Active Sessions',
      loadingSessions: 'Loading sessions...',
      noSessions: 'No active sessions found',
      currentSession: 'Current',
      ip: 'IP:',
      lastActive: 'Last active:',
      revoke: 'Revoke',
    },

    // Notification settings
    notifications: {
      preferences: 'Notification Preferences',
      frequency: 'Notification Frequency',
      email: 'Email Notifications',
      projectUpdates: 'Project Updates',
      projectUpdatesDesc: 'Get notified about project changes and milestones',
      timeReminders: 'Time Reminders',
      timeRemindersDesc: 'Reminders to start/stop time tracking',
      teamInvitations: 'Team Invitations',
      teamInvitationsDesc: 'Notifications about team invitations and updates',
      weeklyReports: 'Weekly Reports',
      weeklyReportsDesc: 'Weekly time tracking summaries',
      securityAlerts: 'Security Alerts',
      securityAlertsDesc: 'Important security notifications',
      push: 'Push Notifications',
      timerAlerts: 'Timer Alerts',
      timerAlertsDesc: 'Alerts when timer starts, stops, or reaches limits',
      breakReminders: 'Break Reminders',
      breakRemindersDesc: 'Reminders to take breaks during work sessions',
      taskDeadlines: 'Task Deadlines',
      taskDeadlinesDesc: 'Notifications about approaching deadlines',
      teamMessages: 'Team Messages',
      teamMessagesDesc: 'Messages from team members',
      inApp: 'In-App Notifications',
      mentions: 'Mentions',
      mentionsDesc: 'When someone mentions you in comments',
      comments: 'Comments',
      commentsDesc: 'New comments on your projects or tasks',
      approvals: 'Approvals',
      approvalsDesc: 'Time entry approvals and rejections',
      milestones: 'Milestones',
      milestonesDesc: 'Project milestone completions',
    },

    // Billing settings
    billing: {
      currentPlan: 'Current Plan',
      renewsOn: 'Renews on',
      currentPlanBadge: 'Current Plan',
      projects: 'Projects',
      unlimited: 'Unlimited',
      teamMembers: 'Team Members',
      storage: 'Storage',
      availablePlans: 'Available Plans',
      mostPopular: 'Most Popular',
      selectPlan: 'Select Plan',
      paymentMethod: 'Payment Method',
      addCard: 'Add Card',
      loadingPayment: 'Loading payment methods...',
      noPaymentMethod: 'No payment method on file',
      addPaymentMethod: 'Add Payment Method',
      primary: 'Primary',
      expires: 'Expires',
      update: 'Update',
      remove: 'Remove',
      removePaymentMethod: 'Remove Payment Method',
      removeConfirm: 'Are you sure you want to remove the',
      cardEndingIn: 'card ending in',
      cannotUndo: 'This action cannot be undone.',
      removeCard: 'Remove Card',
      removing: 'Removing...',
      billingHistory: 'Billing History',
      paid: 'Paid',
      pending: 'Pending',
      overdue: 'Overdue',
      download: 'Download',
    },

    // Data & Privacy settings
    dataPrivacy: {
      title: 'Data Privacy Settings',
      usageAnalytics: 'Usage Analytics',
      usageAnalyticsDesc: 'Help improve our service with usage data',
      crashReports: 'Crash Reports',
      crashReportsDesc: 'Send crash reports to help fix issues',
      usageDataCollection: 'Usage Data Collection',
      usageDataCollectionDesc: 'Collect anonymous usage statistics',
      marketingEmails: 'Marketing Emails',
      marketingEmailsDesc: 'Receive product updates and offers',
      autoDeleteData: 'Auto-Delete Data',
      autoDeleteDataDesc: 'Automatically delete old data after',
      days: 'days',
      dataRetention: 'Data Retention Period (days)',
      days90: '90 days',
      days180: '180 days',
      year1: '1 year',
      years2: '2 years',
      years3: '3 years',
      neverDelete: 'Never delete',
      backupSync: 'Backup & Sync Settings',
      automaticBackup: 'Automatic Backup',
      automaticBackupDesc: 'Automatically backup your data',
      cloudSync: 'Cloud Sync',
      cloudSyncDesc: 'Sync data across all your devices',
      backupFrequency: 'Backup Frequency',
      daily: 'Daily',
      weekly: 'Weekly',
      monthly: 'Monthly',
      backupRetention: 'Backup Retention (days)',
      days30: '30 days',
      days60: '60 days',
      lastBackup: 'Last Backup',
      never: 'Never',
      backupSize: 'Backup Size',
      dataExport: 'Data Export & Account Management',
      exportYourData: 'Export Your Data',
      exportYourDataDesc: 'Download a copy of all your data',
      exportData: 'Export Data',
      deleteAccount: 'Delete Account',
      deleteAccountDesc: 'Permanently delete your account and all data',
    },

    // Delete account dialogs
    deleteAccount: {
      title: 'Delete Account',
      confirmQuestion: 'Are you sure you want to permanently delete your account?',
      willPermanently: 'This will permanently:',
      deleteProfile: 'Delete your user profile and personal data',
      removeProjects: 'Remove all your projects, tasks, and activities',
      deleteTimeRecords: 'Delete all time tracking records',
      removeFromTeams: 'Remove you from all team collaborations',
      cannotUndo: 'This action cannot be undone!',
      yesDelete: 'Yes, Delete My Account',
      deletingAccount: 'Deleting Account...',
      inProgress: 'Account Deletion in Progress',
      willBeDeleted: 'Your account will be permanently deleted in:',
      seconds: 'seconds',
      changedMind: 'Changed your mind? Click the button below to stop the deletion process.',
      stopDeleting: 'Stop Deleting Account',
      pleaseWait: 'Please wait while we remove your data',
      cancelled: 'Deletion Cancelled',
      cancelledSuccess: 'Account deletion successfully stopped!',
      accountSafe: 'Your account and all data are safe. The deletion process has been cancelled.',
      okGotIt: 'OK, Got it',
    },
  },

  // Time Intelligence page
  timeIntelligence: {
    title: 'Time Intelligence',
    subtitle: 'Auto-detected patterns from your tracked time',
    tabs: {
      suggestions: 'Suggestions',
      patterns: 'Patterns',
      stats: 'Insights',
    },
  },

  // Gamification page
  gamification: {
    header: {
      title: 'Gamification Hub',
      subtitle: 'Level up your productivity game',
      totalXp: 'Total XP',
      teamRank: 'Team Rank',
      dayStreak: 'Day Streak',
    },

    tabs: {
      overview: 'Overview',
      achievements: 'Achievements',
      challenges: 'Challenges',
      streaks: 'Streaks',
      leaderboard: 'Leaderboard',
    },

    loading: {
      session: 'Loading session details…',
      overview: 'Loading your overview…',
      achievements: 'Fetching achievements…',
      challenges: 'Loading challenges…',
      team: 'Loading team data...',
    },

    messages: {
      emailRequired: 'Provide a valid account email or set NEXT_PUBLIC_GAMIFICATION_DEFAULT_EMAIL to view gamification data.',
      streakUnavailable: 'Streak information is unavailable until recent activity is logged.',
    },

    level: {
      title: 'Level',
      xpToNext: 'XP to next level',
      totalXp: 'Total XP',
      progressTo: 'Progress to Level',
    },

    stats: {
      currentStreak: 'Current Streak',
      achievements: 'Achievements',
      weeklyScore: 'Weekly Score',
      productivity: 'Productivity',
    },

    recentAchievements: {
      title: 'Recent Achievements',
    },

    achievementGallery: {
      title: 'Achievement Gallery',
      unlocked: 'Unlocked',
      inProgress: 'In Progress',
      progress: 'Progress',
      unlockedOn: 'Unlocked on',
    },

    rarity: {
      common: 'common',
      rare: 'rare',
      epic: 'epic',
      legendary: 'legendary',
    },

    challenges: {
      title: 'Active Challenges',
      joinChallenge: 'Join Challenge',
      progress: 'Progress',
      type: 'Type',
      expiresIn: 'Expires In',
      reward: 'Reward',
      expired: 'Expired',
      completed: 'Completed',
      continueChallenge: 'Continue Challenge',
      viewDetails: 'View Details',
    },

    difficulty: {
      easy: 'easy',
      medium: 'medium',
      hard: 'hard',
    },

    streaks: {
      title: 'Streak Tracking',
      currentStreak: 'Current Streak',
      personalBest: 'Personal Best',
      days: 'Days',
      keepItUp: "Keep it up! You're on fire 🔥",
      longestRecord: 'Your longest streak record',
      calendar: 'Streak Calendar',
      calendarDesc: 'Your productivity journey over the past 30 days',
      activeDay: 'Active Day',
      partialDay: 'Partial Day',
      restDay: 'Rest Day',
    },

    leaderboard: {
      title: 'Team Leaderboard',
      hideRankings: 'Hide Rankings',
      showRankings: 'Show Rankings',
      privacySettings: 'Privacy Settings',
      errorLoading: 'Error Loading Team Data',
      noMembers: 'No Team Members Found',
      noMembersDesc: 'No team members are currently available in the system.',
      dayStreak: 'day streak',
      thisWeek: 'this week',
      hidden: 'Leaderboard Hidden',
      hiddenDesc: 'Rankings are hidden for privacy. Click "Show Rankings" to view.',
    },
  },
}
