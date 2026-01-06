// Planning task types for task breakdown and dependencies

export type PlanningTaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'BLOCKED';

export interface PlanningTask {
  id: number;
  projectId: number;
  parentTaskId: number | null;
  title: string;
  description: string | null;
  status: PlanningTaskStatus;
  startDate: string | null; // ISO date string YYYY-MM-DD
  endDate: string | null;
  estimatedHours: number | null;
  loggedHours: number | null;
  assigneeId: number | null;
  assigneeName: string | null;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;

  // Hierarchy
  children: PlanningTask[];
  hasChildren: boolean;

  // Dependencies
  dependsOnIds: number[];
  dependentIds: number[];

  // Rollup values (for parent tasks)
  totalEstimatedHours: number | null;
  totalLoggedHours: number | null;
  computedStatus: PlanningTaskStatus | null;

  // Computed helpers
  remainingHours: number | null;
  isAtRisk: boolean;
  atRiskReason: string | null;
}

export interface CreatePlanningTaskRequest {
  projectId: number;
  parentTaskId?: number | null;
  title: string;
  description?: string;
  status?: PlanningTaskStatus;
  startDate?: string | null;
  endDate?: string | null;
  estimatedHours?: number | null;
  assigneeId?: number | null;
  assigneeName?: string | null;
  orderIndex?: number;
  dependsOnIds?: number[];
}

export interface UpdatePlanningTaskRequest {
  parentTaskId?: number | null;
  title?: string;
  description?: string;
  status?: PlanningTaskStatus;
  startDate?: string | null;
  endDate?: string | null;
  estimatedHours?: number | null;
  assigneeId?: number | null;
  assigneeName?: string | null;
  orderIndex?: number;
  dependsOnIds?: number[];
}

export interface ReorderTasksRequest {
  taskOrder: TaskOrderItem[];
}

export interface TaskOrderItem {
  taskId: number;
  orderIndex: number;
}

// Helper to get display name for status
export function getStatusDisplayName(status: PlanningTaskStatus): string {
  const names: Record<PlanningTaskStatus, string> = {
    TODO: 'To Do',
    IN_PROGRESS: 'In Progress',
    DONE: 'Done',
    BLOCKED: 'Blocked',
  };
  return names[status] || status;
}

// Helper to get status color class
export function getStatusColor(status: PlanningTaskStatus): string {
  const colors: Record<PlanningTaskStatus, string> = {
    TODO: 'bg-gray-100 text-gray-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    DONE: 'bg-green-100 text-green-800',
    BLOCKED: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

// Helper to format hours
export function formatHours(hours: number | null | undefined): string {
  if (hours === null || hours === undefined) return '-';
  return `${hours.toFixed(1)}h`;
}

// Helper to calculate progress percentage
export function calculateProgress(logged: number | null, estimated: number | null): number {
  if (!estimated || estimated === 0) return 0;
  const loggedHours = logged || 0;
  return Math.min(100, Math.round((loggedHours / estimated) * 100));
}
