// Main barrel export for all shared types
// Import from here: import { User, Project, Task } from '@/types'

// Common utility types
export * from './common';

// User related
export * from './user';

// Project related
export * from './project';

// Client related
export * from './client';

// Task related
export * from './task';

// Team related
export * from './team';

// Messaging
export * from './messaging';

// Notifications
export * from './notification';

// Settings
export * from './settings';

// Analytics
export * from './analytics';

// Gamification
export * from './gamification';

// Forms
export * from './forms';

// Calendar
export * from './calendar';

// API DTOs
export * from './api';

// Planning (Task Breakdown & Dependencies)
export * from './planning';

// Milestones
export * from './milestone';

// getStatusColor is exported by both planning and milestone; the barrel uses planning's
export { getStatusColor } from './planning';

// Attachments
export * from './attachment';
