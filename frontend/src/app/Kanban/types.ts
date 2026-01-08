import type { PlanningTask, PlanningTaskStatus } from '@/types';

export interface KanbanColumn {
  id: PlanningTaskStatus;
  title: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export interface DragState {
  taskId: number | null;
  sourceColumn: PlanningTaskStatus | null;
}

export interface KanbanCardProps {
  task: PlanningTask;
  onEdit: (task: PlanningTask) => void;
  onDelete: (taskId: number) => void;
  onStatusChange: (taskId: number, newStatus: PlanningTaskStatus) => void;
  isDragging?: boolean;
}

export interface KanbanColumnProps {
  column: KanbanColumn;
  tasks: PlanningTask[];
  onEdit: (task: PlanningTask) => void;
  onDelete: (taskId: number) => void;
  onStatusChange: (taskId: number, newStatus: PlanningTaskStatus) => void;
  onDragStart: (taskId: number, status: PlanningTaskStatus) => void;
  onDragEnd: () => void;
  onDrop: (status: PlanningTaskStatus) => void;
  dragState: DragState;
}

export const KANBAN_COLUMNS: KanbanColumn[] = [
  { id: 'TODO', title: 'To Do', color: '#6B7280', bgColor: '#F3F4F6', borderColor: '#D1D5DB' },
  { id: 'IN_PROGRESS', title: 'In Progress', color: '#2563EB', bgColor: '#EFF6FF', borderColor: '#93C5FD' },
  { id: 'BLOCKED', title: 'Blocked', color: '#DC2626', bgColor: '#FEF2F2', borderColor: '#FCA5A5' },
  { id: 'DONE', title: 'Done', color: '#16A34A', bgColor: '#F0FDF4', borderColor: '#86EFAC' },
];

export function getColumnByStatus(status: PlanningTaskStatus): KanbanColumn {
  return KANBAN_COLUMNS.find(col => col.id === status) || KANBAN_COLUMNS[0];
}
