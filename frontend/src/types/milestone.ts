// milestone types for project deadline tracking

export type MilestoneStatus = 'UPCOMING' | 'PENDING' | 'COMPLETED' | 'OVERDUE';

export interface Milestone {
  id: number;
  projectId: number;
  title: string;
  description: string | null;
  status: MilestoneStatus;
  dueDate: string;
  completedDate: string | null;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;
  overdue: boolean;
  daysUntilDue: number;
  projectName: string | null;
}

export interface CreateMilestoneRequest {
  projectId: number;
  title: string;
  description?: string;
  status?: MilestoneStatus;
  dueDate: string;
  orderIndex?: number;
}

export interface UpdateMilestoneRequest {
  title?: string;
  description?: string;
  status?: MilestoneStatus;
  dueDate?: string;
  completedDate?: string;
  orderIndex?: number;
}

export interface MilestoneStats {
  completed: number;
  pending: number;
  upcoming: number;
  overdue: number;
  total: number;
}

// ui helpers
export function getStatusLabel(status: MilestoneStatus): string {
  const labels: Record<MilestoneStatus, string> = {
    UPCOMING: 'Upcoming',
    PENDING: 'Pending',
    COMPLETED: 'Completed',
    OVERDUE: 'Overdue',
  };
  return labels[status] || status;
}

export function getStatusColor(status: MilestoneStatus): string {
  const colors: Record<MilestoneStatus, string> = {
    UPCOMING: 'bg-gray-100 text-gray-700',
    PENDING: 'bg-blue-100 text-blue-700',
    COMPLETED: 'bg-green-100 text-green-700',
    OVERDUE: 'bg-red-100 text-red-700',
  };
  return colors[status] || 'bg-gray-100 text-gray-700';
}
