// Shared status and utility types used across the app

// Generic status for entities like projects and clients
export type EntityStatus = 'active' | 'archived';

// Project-specific status
export type ProjectStatus = 'in-progress' | 'completed';

// Task status values
export type TaskStatus = 'In Progress' | 'Completed';

// Where a task came from
export type TaskSource = 'manual' | 'voice';

// Team member online status
export type MemberStatus = 'active' | 'break' | 'offline';

// Priority levels used in projects and tasks
export type Priority = 'high' | 'medium' | 'low';

// Time range options for filters and analytics
export type TimeRange = 'week' | 'month' | 'quarter' | 'year';

// Period type for dashboard
export type PeriodType = 'today' | 'week' | 'month';

// Common timestamp fields that most entities have
export interface Timestamps {
  createdAt?: string;
  updatedAt?: string;
}

// Base entity with id - most entities extend this
export interface BaseEntity extends Timestamps {
  id?: number | string;
}

// Simple id + name pair - used for dropdowns and references
export interface IdNamePair {
  id: string;
  name: string;
}
