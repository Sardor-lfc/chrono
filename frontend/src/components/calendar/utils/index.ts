 

import { TAB_COLORS, NAVIGATION_INTERVALS } from '../constants';
import { CalendarView, TabType } from '../types';

/**
 * Get CSS Classes for Tab Colors
 *
 * Returns the appropriate color classes based on whether a tab is active.
 *
 * @param color - The color theme (blue, emerald, purple, etc.)
 * @param isActive - Whether this tab is currently selected
 * @returns CSS class string for styling the tab
 *
 * Example:
 * getTabColorClasses('blue', true) → 'bg-blue-500 text-white'
 * getTabColorClasses('blue', false) → 'text-blue-600 hover:bg-blue-50'
 */
export function getTabColorClasses(
  color: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose',
  isActive: boolean
): string {
  const colorScheme = TAB_COLORS[color];
  return isActive ? colorScheme.active : colorScheme.inactive;
}

/**
 * Calculate Navigation Date
 *
 * Determines what the new date should be when user clicks
 * Previous, Next, or Today buttons.
 *
 * @param currentDate - The current date being displayed
 * @param action - Which button was clicked (PREV, NEXT, or TODAY)
 * @param view - Current calendar view (day, week, or month)
 * @returns The new date to display
 *
 * Example:
 * calculateNavigationDate(new Date('2025-11-07'), 'NEXT', 'week')
 * → Returns date for Nov 14, 2025 (7 days later)
 */
export function calculateNavigationDate(
  currentDate: Date,
  action: 'PREV' | 'NEXT' | 'TODAY',
  view: CalendarView
): Date {
  // TODAY button always returns today's date
  if (action === 'TODAY') {
    return new Date();
  }

  // Get how many days to move based on current view
  const interval = NAVIGATION_INTERVALS[view];

  // Create a new date object (don't modify the original)
  const newDate = new Date(currentDate);

  // Move forward or backward by the interval
  if (action === 'NEXT') {
    newDate.setDate(newDate.getDate() + interval);
  } else if (action === 'PREV') {
    newDate.setDate(newDate.getDate() - interval);
  }

  return newDate;
}

/**
 * Check if Modal Should Be Open
 *
 * Helper to determine if any form modal is currently open.
 * Useful for preventing multiple modals from opening at once.
 *
 * @param formStates - Object containing all form visibility states
 * @returns true if at least one modal is open
 */
export function isAnyModalOpen(formStates: {
  showActivityForm: boolean;
  showProjectForm: boolean;
  showClientForm: boolean;
  showTaskForm: boolean;
  showSessionForm: boolean;
  showPDFReports: boolean;
}): boolean {
  return Object.values(formStates).some(state => state === true);
}

/**
 * Format Tab ID to Entity Type
 *
 * Converts a tab ID to its entity type name.
 * Used when performing actions based on the active tab.
 *
 * @param tabId - The ID of the tab
 * @returns Lowercase entity type name
 *
 * Example:
 * formatTabToEntityType('Activity') → 'activity'
 * formatTabToEntityType('Clients') → 'client'
 */
export function formatTabToEntityType(tabId: TabType): string {
  // Convert to lowercase and remove trailing 's' if present
  const entityType = tabId.toLowerCase();
  return entityType.endsWith('s') ? entityType.slice(0, -1) : entityType;
}

/**
 * Get Success Message for Action
 *
 * Generates appropriate success messages for different actions.
 *
 * @param action - The action that was performed (create, update, delete)
 * @param entityType - The type of entity (activity, client, etc.)
 * @returns User-friendly success message
 *
 * Example:
 * getSuccessMessage('create', 'activity') → 'Activity created successfully'
 * getSuccessMessage('delete', 'client') → 'Client deleted successfully'
 */
export function getSuccessMessage(
  action: 'create' | 'update' | 'delete',
  entityType: string
): string {
  const capitalizedEntity = entityType.charAt(0).toUpperCase() + entityType.slice(1);

  switch (action) {
    case 'create':
      return `${capitalizedEntity} created successfully`;
    case 'update':
      return `${capitalizedEntity} updated successfully`;
    case 'delete':
      return `${capitalizedEntity} deleted successfully`;
    default:
      return `${capitalizedEntity} action completed`;
  }
}

/**
 * Validate Date Range
 *
 * Checks if a date is within a valid range.
 * Useful for preventing users from selecting dates too far in the past or future.
 *
 * @param date - The date to validate
 * @param minDate - Earliest allowed date (optional)
 * @param maxDate - Latest allowed date (optional)
 * @returns true if date is valid
 */
export function validateDateRange(
  date: Date,
  minDate?: Date,
  maxDate?: Date
): boolean {
  if (minDate && date < minDate) return false;
  if (maxDate && date > maxDate) return false;
  return true;
}

/**
 * Get Week Start and End Dates
 *
 * Given any date, returns the start and end of that week.
 * Useful for week view calculations.
 *
 * @param date - Any date within the week
 * @returns Object with start and end dates of the week
 */
export function getWeekBoundaries(date: Date): { start: Date; end: Date } {
  const start = new Date(date);
  const end = new Date(date);

  // Find Sunday (week start)
  const day = start.getDay();
  start.setDate(start.getDate() - day);

  // Find Saturday (week end)
  end.setDate(start.getDate() + 6);

  return { start, end };
}
