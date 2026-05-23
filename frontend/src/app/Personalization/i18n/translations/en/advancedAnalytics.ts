export const advancedAnalytics = {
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
}
