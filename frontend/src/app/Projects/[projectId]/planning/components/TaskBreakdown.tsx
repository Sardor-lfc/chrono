'use client';

import React, { useState, useCallback } from 'react';
import useSWR from 'swr';
import { Plus, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { toast } from 'sonner';
import type { PlanningTask, CreatePlanningTaskRequest, UpdatePlanningTaskRequest } from '@/types';
import {
  fetchPlanningTasks,
  createPlanningTask,
  updatePlanningTask,
  deletePlanningTask,
  getPlanningTasksKey,
} from '@/lib/api/planning/planningApi';
import { fetchProjects } from '@/lib/api/projects/projectsApi';
import TaskRow from './TaskRow';
import TaskEditor from './TaskEditor';

interface TaskBreakdownProps {
  projectId: number;
}

export default function TaskBreakdown({ projectId }: TaskBreakdownProps) {
  const { themeColors } = useTheme();

  // State for task editor dialog
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<PlanningTask | null>(null);
  const [parentTaskId, setParentTaskId] = useState<number | null>(null);

  // Fetch tasks with hierarchy
  const { data: tasks, error, isLoading, mutate } = useSWR<PlanningTask[]>(
    getPlanningTasksKey(projectId),
    () => fetchPlanningTasks(projectId),
    { revalidateOnFocus: false }
  );

  // Fetch flat list for dependency selection
  const { data: flatTasks } = useSWR<PlanningTask[]>(
    getPlanningTasksKey(projectId, true),
    () => fetchPlanningTasks(projectId, true),
    { revalidateOnFocus: false }
  );

  // Fetch project info for header
  const { data: projects } = useSWR('projects', fetchProjects);
  const project = projects?.find(p => p.id === projectId);

  // Calculate totals
  const totalEstimated = flatTasks?.reduce((sum, t) => sum + (t.estimatedHours || 0), 0) || 0;
  const totalLogged = flatTasks?.reduce((sum, t) => sum + (t.loggedHours || 0), 0) || 0;
  const totalTasks = flatTasks?.length || 0;
  const completedTasks = flatTasks?.filter(t => t.status === 'DONE').length || 0;

  // Open editor for new task
  const handleAddTask = useCallback((parentId: number | null = null) => {
    setEditingTask(null);
    setParentTaskId(parentId);
    setEditorOpen(true);
  }, []);

  // Open editor for editing
  const handleEditTask = useCallback((task: PlanningTask) => {
    setEditingTask(task);
    setParentTaskId(task.parentTaskId);
    setEditorOpen(true);
  }, []);

  // Save task (create or update)
  const handleSaveTask = useCallback(async (data: CreatePlanningTaskRequest | UpdatePlanningTaskRequest) => {
    try {
      if (editingTask) {
        await updatePlanningTask(editingTask.id, data as UpdatePlanningTaskRequest);
        toast.success('Task updated');
      } else {
        await createPlanningTask({
          ...data,
          projectId,
          parentTaskId: parentTaskId,
        } as CreatePlanningTaskRequest);
        toast.success('Task created');
      }
      setEditorOpen(false);
      setEditingTask(null);
      mutate();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save task';
      toast.error(errorMessage);
    }
  }, [editingTask, projectId, parentTaskId, mutate]);

  // Delete task
  const handleDeleteTask = useCallback(async (taskId: number) => {
    try {
      await deletePlanningTask(taskId);
      toast.success('Task deleted');
      mutate();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete task';
      toast.error(errorMessage);
    }
  }, [mutate]);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div
          className="animate-spin rounded-full h-8 w-8 border-b-2"
          style={{ borderColor: themeColors.primary }}
        />
        <span className="ml-2" style={{ color: themeColors.secondary }}>
          Loading tasks...
        </span>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-600">Failed to load tasks. Please try again.</p>
        <Button onClick={() => mutate()} variant="outline" className="mt-2">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
          {project?.name || 'Project'} - Task Planning
        </h1>
        <p style={{ color: themeColors.secondary }}>
          Break down work into tasks and subtasks, set estimates, and manage dependencies
        </p>
      </div>

      {/* Stats bar */}
      <div
        className="grid grid-cols-4 gap-4 mb-6 p-4 rounded-lg"
        style={{ backgroundColor: themeColors.cardBg }}
      >
        <div>
          <p className="text-sm" style={{ color: themeColors.secondary }}>Total Tasks</p>
          <p className="text-xl font-semibold" style={{ color: themeColors.primary }}>
            {totalTasks}
          </p>
        </div>
        <div>
          <p className="text-sm" style={{ color: themeColors.secondary }}>Completed</p>
          <p className="text-xl font-semibold" style={{ color: themeColors.primary }}>
            {completedTasks} / {totalTasks}
          </p>
        </div>
        <div>
          <p className="text-sm" style={{ color: themeColors.secondary }}>Estimated Hours</p>
          <p className="text-xl font-semibold" style={{ color: themeColors.primary }}>
            {totalEstimated.toFixed(1)}h
          </p>
        </div>
        <div>
          <p className="text-sm" style={{ color: themeColors.secondary }}>Logged Hours</p>
          <p className="text-xl font-semibold" style={{ color: themeColors.primary }}>
            {totalLogged.toFixed(1)}h
          </p>
        </div>
      </div>

      {/* Actions bar */}
      <div className="flex justify-between items-center mb-4">
        <Button
          onClick={() => handleAddTask(null)}
          style={{ backgroundColor: themeColors.primary, color: '#FFFFFF' }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </Button>
        <Button
          variant="outline"
          onClick={() => mutate()}
          style={{ borderColor: themeColors.border, color: themeColors.secondary }}
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Task list header */}
      <div
        className="grid grid-cols-12 gap-2 px-4 py-2 text-sm font-medium rounded-t-lg"
        style={{ backgroundColor: themeColors.cardBg, color: themeColors.secondary }}
      >
        <div className="col-span-5">Task</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-1 text-right">Est.</div>
        <div className="col-span-1 text-right">Logged</div>
        <div className="col-span-2">Assignee</div>
        <div className="col-span-1 text-right">Actions</div>
      </div>

      {/* Task list */}
      <div
        className="border rounded-b-lg divide-y"
        style={{ borderColor: themeColors.border }}
      >
        {tasks && tasks.length > 0 ? (
          tasks.map(task => (
            <TaskRow
              key={task.id}
              task={task}
              level={0}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onAddSubtask={(parentId) => handleAddTask(parentId)}
              allTasks={flatTasks || []}
            />
          ))
        ) : (
          <div className="p-8 text-center" style={{ color: themeColors.secondary }}>
            <p>No tasks yet. Click "Add Task" to create your first task.</p>
          </div>
        )}
      </div>

      {/* Task editor dialog */}
      <TaskEditor
        open={editorOpen}
        onOpenChange={setEditorOpen}
        task={editingTask}
        allTasks={flatTasks || []}
        onSave={handleSaveTask}
      />
    </div>
  );
}
