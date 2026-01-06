'use client';

import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  Link2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import type { PlanningTask } from '@/types';
import { getStatusColor, getStatusDisplayName, formatHours } from '@/types/planning';

interface TaskRowProps {
  task: PlanningTask;
  level: number;
  onEdit: (task: PlanningTask) => void;
  onDelete: (taskId: number) => void;
  onAddSubtask: (parentTaskId: number) => void;
  allTasks: PlanningTask[];
}

export default function TaskRow({
  task,
  level,
  onEdit,
  onDelete,
  onAddSubtask,
  allTasks,
}: TaskRowProps) {
  const { themeColors } = useTheme();
  const [expanded, setExpanded] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Calculate indent based on level
  const indent = level * 24;

  // Get display status (use computed for parents, regular for leaves)
  const displayStatus = task.hasChildren && task.computedStatus ? task.computedStatus : task.status;

  // Get display hours (use rollup for parents)
  const displayEstimated = task.hasChildren && task.totalEstimatedHours !== null
    ? task.totalEstimatedHours
    : task.estimatedHours;
  const displayLogged = task.hasChildren && task.totalLoggedHours !== null
    ? task.totalLoggedHours
    : task.loggedHours;

  // Get dependency info
  const dependencyCount = task.dependsOnIds?.length || 0;
  const getDependencyNames = () => {
    if (!task.dependsOnIds || task.dependsOnIds.length === 0) return '';
    const names = task.dependsOnIds
      .map(id => allTasks.find(t => t.id === id)?.title)
      .filter(Boolean);
    return `Depends on: ${names.join(', ')}`;
  };

  return (
    <>
      <div
        className="grid grid-cols-12 gap-2 px-4 py-3 items-center hover:bg-opacity-50 transition-colors"
        style={{
          backgroundColor: level % 2 === 0 ? 'transparent' : `${themeColors.cardBg}40`,
        }}
      >
        {/* Task name with expand/collapse and indent */}
        <div className="col-span-5 flex items-center" style={{ paddingLeft: `${indent}px` }}>
          {/* Expand/collapse button for tasks with children */}
          {task.hasChildren ? (
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-1 mr-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {expanded ? (
                <ChevronDown className="w-4 h-4" style={{ color: themeColors.secondary }} />
              ) : (
                <ChevronRight className="w-4 h-4" style={{ color: themeColors.secondary }} />
              )}
            </button>
          ) : (
            <span className="w-6" />
          )}

          {/* Task title */}
          <span
            className="font-medium truncate"
            style={{ color: themeColors.primary }}
            title={task.title}
          >
            {task.title}
          </span>

          {/* Dependency indicator */}
          {dependencyCount > 0 && (
            <span
              className="ml-2 flex items-center text-xs"
              style={{ color: themeColors.secondary }}
              title={getDependencyNames()}
            >
              <Link2 className="w-3 h-3 mr-1" />
              {dependencyCount}
            </span>
          )}

          {/* At-risk warning */}
          {task.isAtRisk && (
            <span
              className="ml-2 flex items-center text-xs text-amber-600"
              title={task.atRiskReason || 'Schedule at risk'}
            >
              <AlertTriangle className="w-3 h-3 mr-1" />
              At Risk
            </span>
          )}
        </div>

        {/* Status badge */}
        <div className="col-span-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(displayStatus)}`}>
            {getStatusDisplayName(displayStatus)}
          </span>
        </div>

        {/* Estimated hours */}
        <div className="col-span-1 text-right" style={{ color: themeColors.secondary }}>
          {formatHours(displayEstimated)}
        </div>

        {/* Logged hours */}
        <div className="col-span-1 text-right" style={{ color: themeColors.secondary }}>
          {formatHours(displayLogged)}
        </div>

        {/* Assignee */}
        <div
          className="col-span-2 truncate text-sm"
          style={{ color: themeColors.secondary }}
          title={task.assigneeName || ''}
        >
          {task.assigneeName || '-'}
        </div>

        {/* Actions */}
        <div className="col-span-1 flex justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onAddSubtask(task.id)}
            title="Add subtask"
            className="p-1 h-7 w-7"
          >
            <Plus className="w-4 h-4" style={{ color: themeColors.secondary }} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(task)}
            title="Edit task"
            className="p-1 h-7 w-7"
          >
            <Edit2 className="w-4 h-4" style={{ color: themeColors.secondary }} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDeleteDialogOpen(true)}
            title="Delete task"
            className="p-1 h-7 w-7"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </Button>
        </div>
      </div>

      {/* Render children if expanded */}
      {expanded && task.children && task.children.length > 0 && (
        <>
          {task.children.map(child => (
            <TaskRow
              key={child.id}
              task={child}
              level={level + 1}
              onEdit={onEdit}
              onDelete={onDelete}
              onAddSubtask={onAddSubtask}
              allTasks={allTasks}
            />
          ))}
        </>
      )}

      {/* Delete confirmation dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={() => {
          onDelete(task.id);
          setDeleteDialogOpen(false);
        }}
        title="Delete Task"
        description={
          task.hasChildren
            ? 'This task has subtasks. Delete subtasks first before deleting this task.'
            : `Are you sure you want to delete "${task.title}"? This action cannot be undone.`
        }
        confirmText="Delete"
        variant="danger"
        themeColors={themeColors}
      />
    </>
  );
}
