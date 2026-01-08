'use client';

import React, { useState, useMemo } from 'react';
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
  const [dragState, setDragState] = useState<DragState>({
    taskId: null,
    sourceColumn: null,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<PlanningTask | null>(null);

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

    flatten(tasks);
    return result;
  }, [tasks]);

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

    try {
      await updatePlanningTask(taskId, { status: newStatus });
      toast.success(`Task moved to ${KANBAN_COLUMNS.find(c => c.id === newStatus)?.title}`);
      onRefresh();
    } catch (err) {
      toast.error('Failed to update task status');
      console.error('Status update failed:', err);
    }
  };

  const handleStatusChange = async (taskId: number, newStatus: PlanningTaskStatus) => {
    try {
      await updatePlanningTask(taskId, { status: newStatus });
      toast.success('Status updated');
      onRefresh();
    } catch {
      toast.error('Failed to update status');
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
      toast.success('Task created');
      onRefresh();
    } catch (err) {
      toast.error('Failed to create task');
      throw err;
    }
  };

  const handleUpdate = async (taskId: number, data: Partial<CreatePlanningTaskRequest>) => {
    try {
      await updatePlanningTask(taskId, data);
      toast.success('Task updated');
      onRefresh();
    } catch (err) {
      toast.error('Failed to update task');
      throw err;
    }
  };

  const handleDelete = async (taskId: number) => {
    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await deletePlanningTask(taskId);
      toast.success('Task deleted');
      onRefresh();
    } catch {
      toast.error('Failed to delete task. It may have subtasks or dependencies.');
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold text-gray-800">
            {flattenedTasks.length} task{flattenedTasks.length !== 1 ? 's' : ''}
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
          Add Task
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 pb-4 min-w-max">
          {KANBAN_COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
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
