// different period options user can pick from
export const PERIOD_TYPES = ['today', 'week', 'month'] as const;

// basic time conversion stuff we use everywhere
export const DEFAULT_TIME_VALUES = {
  MINUTES_PER_HOUR: 60,
  HOURS_PER_DAY: 24,
  DAYS_PER_WEEK: 7,
  WEEKS_TO_DISPLAY: 4,
} as const;

// chart styling configs so we dont have to repeat these values
export const CHART_CONFIG = {
  CHART_HEIGHT: 'h-96',
  POINT_RADIUS: 6,
  HOVER_POINT_RADIUS: 8,
  BORDER_WIDTH: 2,
  BORDER_RADIUS: 6,
  TENSION: 0.4,
} as const;

// all our color definitions in one place - makes it easier to keep things consistent
export const COLORS = {
  BLUE: {
    primary: '#3b82f6',
    bg: '#3b82f6cc',
    bgLight: '#3b82f61a',
    text: 'text-blue-600',
    bgClass: 'bg-blue-100',
    hoverClass: 'bg-blue-50 hover:bg-blue-100',
  },
  EMERALD: {
    primary: '#10b981',
    bg: '#10b981cc',
    bgLight: '#10b9811a',
    text: 'text-emerald-600',
    bgClass: 'bg-emerald-100',
    hoverClass: 'bg-emerald-50 hover:bg-emerald-100',
  },
  AMBER: {
    primary: '#f59e0b',
    bg: '#f59e0bcc',
    bgLight: '#f59e0b1a',
    text: 'text-amber-600',
    bgClass: 'bg-amber-100',
  },
  VIOLET: {
    primary: '#8b5cf6',
    bg: '#8b5cf6cc',
    bgLight: '#8b5cf61a',
    text: 'text-violet-600',
    bgClass: 'bg-violet-100',
    hoverClass: 'bg-violet-50 hover:bg-violet-100',
  },
  RED: {
    primary: '#ef4444',
    bg: '#ef4444cc',
  },
  SKY: {
    primary: '#0ea5e9',
    bg: '#0ea5e9cc',
  },
  PURPLE: {
    primary: '#a855f7',
    bg: '#a855f7cc',
  },
  GREEN: {
    primary: '#22c55e',
    bg: '#22c55ecc',
  },
} as const;

// colors arrays for chart datasets - just pulling from the main colors above
export const CHART_COLORS = {
  BACKGROUNDS: [
    COLORS.BLUE.bg,
    COLORS.EMERALD.bg,
    COLORS.AMBER.bg,
    COLORS.VIOLET.bg,
    COLORS.RED.bg,
    COLORS.SKY.bg,
    COLORS.PURPLE.bg,
    COLORS.GREEN.bg,
  ],
  BORDERS: [
    COLORS.BLUE.primary,
    COLORS.EMERALD.primary,
    COLORS.AMBER.primary,
    COLORS.VIOLET.primary,
    COLORS.RED.primary,
    COLORS.SKY.primary,
    COLORS.PURPLE.primary,
    COLORS.GREEN.primary,
  ],
} as const;

// tooltip settings for charts (those little popups when you hover)
export const TOOLTIP_CONFIG = {
  backgroundColor: '#fffffff2',
  titleColor: '#1f2937',
  bodyColor: '#1f2937',
  borderColor: '#e5e7eb',
  borderWidth: 1,
  cornerRadius: 12,
} as const;

// grid lines config for charts
export const GRID_CONFIG = {
  color: '#0000000d',
  xAxisDisplay: false,
} as const;

// titles for the metric cards at the top
export const METRIC_TITLES = {
  TODAY_FOCUS: "Today's Focus",
  TOTAL_WORK: 'Total Work',
  EFFICIENCY: 'Efficiency',
  WEEKLY_FOCUS: 'Weekly Focus',
} as const;

// chart titles
export const CHART_TITLES = {
  TIME_DISTRIBUTION: 'Time Distribution',
  WEEKLY_PROGRESS: 'Weekly Progress',
  CLIENT_DISTRIBUTION: 'Client Distribution',
  PRODUCTIVITY_TRENDS: 'Productivity Trends',
} as const;

// quick action buttons config
export const QUICK_ACTIONS = [
  {
    title: 'Start Timer',
    description: 'Begin tracking time',
    color: 'blue' as const,
  },
  {
    title: 'View Reports',
    description: 'Detailed analytics',
    color: 'emerald' as const,
  },
  {
    title: 'Settings',
    description: 'Configure tracking',
    color: 'violet' as const,
  },
] as const;

// main dashboard text content
export const DASHBOARD_TEXT = {
  TITLE: 'Dashboard',
  SUBTITLE: 'Track your productivity and time allocation',
  QUICK_ACTIONS_TITLE: 'Quick Actions',
} as const;

// loading and error messages we show to users
export const MESSAGES = {
  LOADING_WEEKLY: 'Loading weekly data...',
  LOADING_PRODUCTIVITY: 'Loading productivity data...',
  LOADING_CLIENT: 'Loading client data...',
  NO_CLIENT_DATA: 'No client data available',
  ERROR_PREFIX: 'Error: ',
} as const;

// default weekly data when we dont have real data yet
export const DEFAULT_WEEKLY_DATA = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  workTime: [0, 0, 0, 0, 0, 0, 0],
  freeTime: [24, 24, 24, 24, 24, 24, 24],
};

// fallback productivity data
export const DEFAULT_PRODUCTIVITY_DATA = {
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  focusHours: [0, 0, 0, 0],
  unfocusedHours: [0, 0, 0, 0],
};

// sample data for testing/demo purposes (will be replaced with real API data later)
export const SAMPLE_DAILY_STATS = {
  totalMinutes: {
    work: 480,
    focus: 240,
    meetings: 120,
    breaks: 60,
    other: 60,
  },
  clientStats: {
    'Acme Corp': 180,
    'TechStart Inc': 150,
    'Design Studio': 90,
    'Consulting': 60,
  },
  projectStats: {
    'Website Redesign': 200,
    'Mobile App': 150,
    'API Development': 100,
    'Bug Fixes': 30,
  },
  taskStats: {
    'Frontend Development': 180,
    'Backend Development': 120,
    'Testing': 90,
    'Documentation': 60,
    'Meetings': 30,
  },
  categoryStats: {
    'Development': 300,
    'Design': 90,
    'Research': 60,
    'Admin': 30,
  },
  customCategories: {
    'Coding': 240,
    'Meetings': 120,
    'Research': 60,
    'Breaks': 60,
  },
} as const;
