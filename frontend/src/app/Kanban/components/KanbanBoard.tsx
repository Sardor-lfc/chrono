'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { KanbanColumn, TaskModal } from './index';
import { KANBAN_COLUMNS, type DragState } from '../types';
import type { PlanningTask, PlanningTaskStatus, CreatePlanningTaskRequest } from '@/types';
import {
  updatePlanningTask,
  createPlanningTask,
  deletePlanningTask,
} from '@/lib/api/planning/planningApi';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { Skeleton } from '@/components/ui/skeleton';

// placeholder columns while the board is loading its tasks
function BoardSkeleton() {
  return (
    <div className="flex gap-3 sm:gap-4 pb-4 min-w-max">
      {KANBAN_COLUMNS.map((column) => (
        <div key={column.id} className="w-[280px] shrink-0 space-y-3">
          <Skeleton className="h-6 w-1/2" />
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full" style={{ opacity: 1 - i * 0.15 }} />
          ))}
        </div>
      ))}
    </div>
  );
}

interface KanbanBoardProps {
  tasks: PlanningTask[];
  projectId: number;
  isLoading: boolean;
  onRefresh: () => void;
}

export default function KanbanBoard({
  tasks,
  projectId,
  isLoading,
  onRefresh,
}: KanbanBoardProps) {
  const { t } = useTranslation();
  const [dragState, setDragState] = useState<DragState>({
    taskId: null,
    sourceColumn: null,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<PlanningTask | null>(null);

  // local copy of the tasks so a drag can move the card straight away without
  // waiting for the server. gets resynced whenever the parent sends fresh data.
  const [localTasks, setLocalTasks] = useState<PlanningTask[]>(tasks);
  useEffect(() => {
    setLocalTasks(tasks);
  }, [tasks]);

  // walk the tree and set a new status on the matching task
  const setStatusInTree = (list: PlanningTask[], id: number, status: PlanningTaskStatus): PlanningTask[] =>
    list.map((task) => {
      if (task.id === id) {
        return { ...task, status, computedStatus: status };
      }
      if (task.children?.length > 0) {
        return { ...task, children: setStatusInTree(task.children, id, status) };
      }
      return task;
    });

  const getColumnTitle = (columnId: PlanningTaskStatus): string => {
    const columnMap: Record<PlanningTaskStatus, string> = {
      TODO: t.kanban.columns.todo,
      IN_PROGRESS: t.kanban.columns.inProgress,
      BLOCKED: t.kanban.columns.blocked,
      DONE: t.kanban.columns.done,
    };
    return columnMap[columnId] || columnId;
  };

  // flatten nested tasks so we can show them all
  const flattenedTasks = useMemo(() => {
    const result: PlanningTask[] = [];

    const flatten = (taskList: PlanningTask[]) => {
      for (const task of taskList) {
        result.push(task);
        if (task.children?.length > 0) {
          flatten(task.children);
        }
      }
    };

    flatten(localTasks);
    return result;
  }, [localTasks]);

  // group by status
  const tasksByStatus = useMemo(() => {
    const grouped: Record<PlanningTaskStatus, PlanningTask[]> = {
      TODO: [],
      IN_PROGRESS: [],
      DONE: [],
      BLOCKED: [],
    };

    flattenedTasks.forEach((task) => {
      const status = task.computedStatus || task.status;
      grouped[status].push(task);
    });

    return grouped;
  }, [flattenedTasks]);

  const handleDragStart = (taskId: number, status: PlanningTaskStatus) => {
    setDragState({ taskId, sourceColumn: status });
  };

  const handleDragEnd = () => {
    setDragState({ taskId: null, sourceColumn: null });
  };

  const handleDrop = async (newStatus: PlanningTaskStatus) => {
    const { taskId, sourceColumn } = dragState;

    if (!taskId || sourceColumn === newStatus) {
      handleDragEnd();
      return;
    }

    handleDragEnd();

    // move the card now, sync with server after
    const snapshot = localTasks;
    setLocalTasks((prev) => setStatusInTree(prev, taskId, newStatus));

    try {
      await updatePlanningTask(taskId, { status: newStatus });
      toast.success(t.kanban.messages.taskMoved.replace('{column}', getColumnTitle(newStatus)));
      onRefresh();
    } catch (err) {
      setLocalTasks(snapshot);
      toast.error(t.kanban.messages.updateFailed);
      console.error('Status update failed:', err);
    }
  };

  const handleStatusChange = async (taskId: number, newStatus: PlanningTaskStatus) => {
    const snapshot = localTasks;
    setLocalTasks((prev) => setStatusInTree(prev, taskId, newStatus));

    try {
      await updatePlanningTask(taskId, { status: newStatus });
      toast.success(t.kanban.messages.statusUpdated);
      onRefresh();
    } catch {
      setLocalTasks(snapshot);
      toast.error(t.kanban.messages.statusUpdateFailed);
    }
  };

  const handleEdit = (task: PlanningTask) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSave = async (data: CreatePlanningTaskRequest) => {
    try {
      await createPlanningTask(data);
      toast.success(t.kanban.messages.taskCreated);
      onRefresh();
    } catch (err) {
      toast.error(t.kanban.messages.createFailed);
      throw err;
    }
  };

  const handleUpdate = async (taskId: number, data: Partial<CreatePlanningTaskRequest>) => {
    try {
      await updatePlanningTask(taskId, data);
      toast.success(t.kanban.messages.taskUpdated);
      onRefresh();
    } catch (err) {
      toast.error(t.kanban.messages.updateTaskFailed);
      throw err;
    }
  };

  const handleDelete = async (taskId: number) => {
    if (!confirm(t.kanban.messages.deleteConfirm)) {
      return;
    }

    try {
      await deletePlanningTask(taskId);
      toast.success(t.kanban.messages.taskDeleted);
      onRefresh();
    } catch {
      toast.error(t.kanban.messages.deleteFailed);
    }
  };

  const taskCountText = flattenedTasks.length === 1
    ? t.kanban.board.taskCount.replace('{count}', '1')
    : t.kanban.board.taskCountPlural.replace('{count}', String(flattenedTasks.length));

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800">
            {taskCountText}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onRefresh}
            disabled={isLoading}
            className="h-8 w-8 p-0"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        <Button onClick={handleCreate} size="sm">
          <Plus className="h-4 w-4 mr-1" />
          <span className="hidden sm:inline">{t.kanban.board.addTask}</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto -mx-3 px-3 sm:mx-0 sm:px-0">
        {isLoading && flattenedTasks.length === 0 ? (
          <BoardSkeleton />
        ) : (
          <div className="flex gap-3 sm:gap-4 pb-4 min-w-max">
            {KANBAN_COLUMNS.map((column) => (
              <KanbanColumn
                key={column.id}
                column={{ ...column, title: getColumnTitle(column.id) }}
                tasks={tasksByStatus[column.id]}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDrop={handleDrop}
                dragState={dragState}
              />
            ))}
          </div>
        )}
      </div>

      <TaskModal
        isOpen={isModalOpen}
        task={editingTask}
        projectId={projectId}
        onClose={handleCloseModal}
        onSave={handleSave}
        onUpdate={handleUpdate}
      />
    </div>
  );
}
