'use client';

import React, { useState, useCallback } from 'react';
import useSWR from 'swr';
import { Plus, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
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
  const { t } = useTranslation();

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

  const handleSaveTask = useCallback(async (data: CreatePlanningTaskRequest | UpdatePlanningTaskRequest) => {
    try {
      if (editingTask) {
        await updatePlanningTask(editingTask.id, data as UpdatePlanningTaskRequest);
        toast.success(t.projects.messages.taskUpdated);
      } else {
        await createPlanningTask({
          ...data,
          projectId,
          parentTaskId: parentTaskId,
        } as CreatePlanningTaskRequest);
        toast.success(t.projects.messages.taskCreated);
      }
      setEditorOpen(false);
      setEditingTask(null);
      mutate();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : t.projects.messages.saveFailed;
      toast.error(errorMessage);
    }
  }, [editingTask, projectId, parentTaskId, mutate, t]);

  const handleDeleteTask = useCallback(async (taskId: number) => {
    try {
      await deletePlanningTask(taskId);
      toast.success(t.projects.messages.taskDeleted);
      mutate();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : t.projects.messages.deleteFailed;
      toast.error(errorMessage);
    }
  }, [mutate, t]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div
          className="animate-spin rounded-full h-8 w-8 border-b-2"
          style={{ borderColor: themeColors.primary }}
        />
        <span className="ml-2" style={{ color: themeColors.secondary }}>
          {t.projects.planning.loadingTasks}
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-600">{t.projects.errors.loadFailed}</p>
        <Button onClick={() => mutate()} variant="outline" className="mt-2">
          {t.projects.buttons.retry}
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 sm:mb-6">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold" style={{ color: themeColors.primary }}>
          {t.projects.planning.title.replace('{projectName}', project?.name || 'Project')}
        </h1>
        <p className="text-sm sm:text-base" style={{ color: themeColors.secondary }}>
          {t.projects.planning.subtitle}
        </p>
      </div>

      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg"
        style={{ backgroundColor: themeColors.cardBg }}
      >
        <div>
          <p className="text-xs sm:text-sm" style={{ color: themeColors.secondary }}>{t.projects.planning.stats.totalTasks}</p>
          <p className="text-lg sm:text-xl font-semibold" style={{ color: themeColors.primary }}>
            {totalTasks}
          </p>
        </div>
        <div>
          <p className="text-xs sm:text-sm" style={{ color: themeColors.secondary }}>{t.projects.planning.stats.completed}</p>
          <p className="text-lg sm:text-xl font-semibold" style={{ color: themeColors.primary }}>
            {completedTasks} / {totalTasks}
          </p>
        </div>
        <div>
          <p className="text-xs sm:text-sm" style={{ color: themeColors.secondary }}>{t.projects.planning.stats.estimatedHours}</p>
          <p className="text-lg sm:text-xl font-semibold" style={{ color: themeColors.primary }}>
            {totalEstimated.toFixed(1)}h
          </p>
        </div>
        <div>
          <p className="text-xs sm:text-sm" style={{ color: themeColors.secondary }}>{t.projects.planning.stats.loggedHours}</p>
          <p className="text-lg sm:text-xl font-semibold" style={{ color: themeColors.primary }}>
            {totalLogged.toFixed(1)}h
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-3 sm:mb-4">
        <Button
          onClick={() => handleAddTask(null)}
          size="sm"
          className="text-sm"
          style={{ backgroundColor: themeColors.primary, color: '#FFFFFF' }}
        >
          <Plus className="w-4 h-4 mr-1 sm:mr-2" />
          {t.projects.buttons.addTask}
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="text-sm"
          onClick={() => mutate()}
          style={{ borderColor: themeColors.border, color: themeColors.secondary }}
        >
          <RefreshCw className="w-4 h-4 mr-1 sm:mr-2" />
          {t.projects.buttons.refresh}
        </Button>
      </div>

      {/* Column headers - desktop only */}
      <div
        className="hidden md:grid grid-cols-12 gap-2 px-4 py-2 text-sm font-medium rounded-t-lg"
        style={{ backgroundColor: themeColors.cardBg, color: themeColors.secondary }}
      >
        <div className="col-span-5">{t.projects.planning.taskList.task}</div>
        <div className="col-span-2">{t.projects.planning.taskList.status}</div>
        <div className="col-span-1 text-right">{t.projects.planning.taskList.estimated}</div>
        <div className="col-span-1 text-right">{t.projects.planning.taskList.logged}</div>
        <div className="col-span-2">{t.projects.planning.taskList.assignee}</div>
        <div className="col-span-1 text-right">{t.projects.planning.taskList.actions}</div>
      </div>

      <div
        className="border rounded-b-lg md:rounded-t-none rounded-t-lg divide-y"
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
            <p>{t.projects.planning.empty}</p>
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
