/**
 * Color Constants
 *
 * Color definitions for charts, themes, and UI elements.
 * Keeping colors in one place makes the design consistent.
 */

// Main color palette
export const COLORS = {
  BLUE: {
    primary: 'rgb(59, 130, 246)',
    bg: 'rgba(59, 130, 246, 0.8)',
    bgLight: 'rgba(59, 130, 246, 0.1)',
    text: 'text-blue-600',
    bgClass: 'bg-blue-100',
    hoverClass: 'bg-blue-50 hover:bg-blue-100',
  },
  EMERALD: {
    primary: 'rgb(16, 185, 129)',
    bg: 'rgba(16, 185, 129, 0.8)',
    bgLight: 'rgba(16, 185, 129, 0.1)',
    text: 'text-emerald-600',
    bgClass: 'bg-emerald-100',
    hoverClass: 'bg-emerald-50 hover:bg-emerald-100',
  },
  AMBER: {
    primary: 'rgb(245, 158, 11)',
    bg: 'rgba(245, 158, 11, 0.8)',
    bgLight: 'rgba(245, 158, 11, 0.1)',
    text: 'text-amber-600',
    bgClass: 'bg-amber-100',
  },
  VIOLET: {
    primary: 'rgb(139, 92, 246)',
    bg: 'rgba(139, 92, 246, 0.8)',
    bgLight: 'rgba(139, 92, 246, 0.1)',
    text: 'text-violet-600',
    bgClass: 'bg-violet-100',
    hoverClass: 'bg-violet-50 hover:bg-violet-100',
  },
  RED: {
    primary: 'rgb(239, 68, 68)',
    bg: 'rgba(239, 68, 68, 0.8)',
  },
  SKY: {
    primary: 'rgb(14, 165, 233)',
    bg: 'rgba(14, 165, 233, 0.8)',
  },
  PURPLE: {
    primary: 'rgb(168, 85, 247)',
    bg: 'rgba(168, 85, 247, 0.8)',
  },
  GREEN: {
    primary: 'rgb(34, 197, 94)',
    bg: 'rgba(34, 197, 94, 0.8)',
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
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  titleColor: '#1f2937',
  bodyColor: '#1f2937',
  borderColor: '#e5e7eb',
  borderWidth: 1,
  cornerRadius: 12,
} as const;

// Grid config (for charts)
export const GRID_CONFIG = {
  color: 'rgba(0, 0, 0, 0.05)',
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
