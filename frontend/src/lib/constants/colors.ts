/**
 * Color Constants
 *
 * Color definitions for charts, themes, and UI elements.
 * Keeping colors in one place makes the design consistent.
 */

// Main color palette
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

// Chart color arrays (for datasets)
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

// Category colors (for analytics)
export const CATEGORY_COLORS: Record<string, string> = {
  Development: 'bg-blue-500',
  Design: 'bg-purple-500',
  Meetings: 'bg-green-500',
  Admin: 'bg-yellow-500',
  Learning: 'bg-pink-500',
  Testing: 'bg-orange-500',
  Planning: 'bg-indigo-500',
  Research: 'bg-teal-500',
  Communication: 'bg-rose-500',
  Documentation: 'bg-gray-500',
};

// Insight card colors (for personalization)
export const INSIGHT_COLORS = {
  tip: {
    border: 'border-blue-200',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  warning: {
    border: 'border-yellow-200',
    bg: 'bg-yellow-50',
    iconColor: 'text-yellow-500',
  },
  achievement: {
    border: 'border-green-200',
    bg: 'bg-green-50',
    iconColor: 'text-green-500',
  },
  suggestion: {
    border: 'border-purple-200',
    bg: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
  default: {
    border: 'border-gray-200',
    bg: 'bg-gray-50',
    iconColor: 'text-gray-500',
  },
} as const;

// Accessibility colors
export const ACCESSIBILITY_COLORS = {
  enabled: 'bg-green-100 text-green-600',
  disabled: 'bg-gray-100 text-gray-400',
} as const;

// Tooltip config (for charts)
export const TOOLTIP_CONFIG = {
  backgroundColor: '#fffffff2',
  titleColor: '#1f2937',
  bodyColor: '#1f2937',
  borderColor: '#e5e7eb',
  borderWidth: 1,
  cornerRadius: 12,
} as const;

// Grid config (for charts)
export const GRID_CONFIG = {
  color: '#0000000d',
  xAxisDisplay: false,
} as const;

// Chart styling config
export const CHART_STYLE_CONFIG = {
  CHART_HEIGHT: 'h-96',
  POINT_RADIUS: 6,
  HOVER_POINT_RADIUS: 8,
  BORDER_WIDTH: 2,
  BORDER_RADIUS: 6,
  TENSION: 0.4,
} as const;

// Quick action colors
export const QUICK_ACTION_COLORS = {
  blue: {
    bg: COLORS.BLUE.bgLight,
    text: COLORS.BLUE.text,
    hover: COLORS.BLUE.hoverClass,
  },
  emerald: {
    bg: COLORS.EMERALD.bgLight,
    text: COLORS.EMERALD.text,
    hover: COLORS.EMERALD.hoverClass,
  },
  violet: {
    bg: COLORS.VIOLET.bgLight,
    text: COLORS.VIOLET.text,
    hover: COLORS.VIOLET.hoverClass,
  },
} as const;
