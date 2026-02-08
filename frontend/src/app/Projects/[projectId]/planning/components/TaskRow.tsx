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
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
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
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const indent = level * 24;
  const displayStatus = task.hasChildren && task.computedStatus ? task.computedStatus : task.status;
  const displayEstimated = task.hasChildren && task.totalEstimatedHours !== null
    ? task.totalEstimatedHours
    : task.estimatedHours;
  const displayLogged = task.hasChildren && task.totalLoggedHours !== null
    ? task.totalLoggedHours
    : task.loggedHours;

  const dependencyCount = task.dependsOnIds?.length || 0;
  const getDependencyNames = () => {
    if (!task.dependsOnIds || task.dependsOnIds.length === 0) return '';
    const names = task.dependsOnIds
      .map(id => allTasks.find(t => t.id === id)?.title)
      .filter(Boolean);
    return t.projects.taskRow.dependsOn.replace('{tasks}', names.join(', '));
  };

  // cap indent on mobile so deeply nested tasks don't fly off screen
  const mobileIndent = Math.min(indent, 48);

  return (
    <>
      {/* Desktop row - 12 col grid */}
      <div
        className="hidden md:grid grid-cols-12 gap-2 px-4 py-3 items-center hover:bg-opacity-50 transition-colors"
        style={{
          backgroundColor: level % 2 === 0 ? 'transparent' : `${themeColors.cardBg}40`,
        }}
      >
        <div className="col-span-5 flex items-center" style={{ paddingLeft: `${indent}px` }}>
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

          <span
            className="font-medium truncate"
            style={{ color: themeColors.primary }}
            title={task.title}
          >
            {task.title}
          </span>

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

          {task.isAtRisk && (
            <span
              className="ml-2 flex items-center text-xs text-amber-600"
              title={task.atRiskReason || t.projects.taskRow.scheduleAtRisk}
            >
              <AlertTriangle className="w-3 h-3 mr-1" />
              {t.projects.taskRow.atRisk}
            </span>
          )}
        </div>

        <div className="col-span-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(displayStatus)}`}>
            {getStatusDisplayName(displayStatus)}
          </span>
        </div>

        <div className="col-span-1 text-right" style={{ color: themeColors.secondary }}>
          {formatHours(displayEstimated)}
        </div>

        <div className="col-span-1 text-right" style={{ color: themeColors.secondary }}>
          {formatHours(displayLogged)}
        </div>

        <div
          className="col-span-2 truncate text-sm"
          style={{ color: themeColors.secondary }}
          title={task.assigneeName || ''}
        >
          {task.assigneeName || '-'}
        </div>

        <div className="col-span-1 flex justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onAddSubtask(task.id)}
            title={t.projects.taskRow.addSubtask}
            className="p-1 h-7 w-7"
          >
            <Plus className="w-4 h-4" style={{ color: themeColors.secondary }} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(task)}
            title={t.projects.taskRow.editTask}
            className="p-1 h-7 w-7"
          >
            <Edit2 className="w-4 h-4" style={{ color: themeColors.secondary }} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDeleteDialogOpen(true)}
            title={t.projects.taskRow.deleteTask}
            className="p-1 h-7 w-7"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </Button>
        </div>
      </div>

      {/* Mobile card layout */}
      <div
        className="md:hidden px-3 py-2.5"
        style={{
          backgroundColor: level % 2 === 0 ? 'transparent' : `${themeColors.cardBg}40`,
          paddingLeft: `${mobileIndent + 12}px`,
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center min-w-0 flex-1">
            {task.hasChildren ? (
              <button
                onClick={() => setExpanded(!expanded)}
                className="p-1 mr-1 rounded shrink-0"
              >
                {expanded ? (
                  <ChevronDown className="w-4 h-4" style={{ color: themeColors.secondary }} />
                ) : (
                  <ChevronRight className="w-4 h-4" style={{ color: themeColors.secondary }} />
                )}
              </button>
            ) : (
              <span className="w-6 shrink-0" />
            )}
            <span
              className="font-medium text-sm truncate"
              style={{ color: themeColors.primary }}
              title={task.title}
            >
              {task.title}
            </span>
            {task.isAtRisk && (
              <AlertTriangle className="w-3 h-3 ml-1 shrink-0 text-amber-600" />
            )}
          </div>
          <div className="flex gap-0.5 shrink-0">
            <Button variant="ghost" size="sm" onClick={() => onAddSubtask(task.id)} className="p-1 h-7 w-7">
              <Plus className="w-3.5 h-3.5" style={{ color: themeColors.secondary }} />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onEdit(task)} className="p-1 h-7 w-7">
              <Edit2 className="w-3.5 h-3.5" style={{ color: themeColors.secondary }} />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setDeleteDialogOpen(true)} className="p-1 h-7 w-7">
              <Trash2 className="w-3.5 h-3.5 text-red-500" />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-1 ml-6 flex-wrap">
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(displayStatus)}`}>
            {getStatusDisplayName(displayStatus)}
          </span>
          {(displayEstimated || displayLogged) && (
            <span className="text-xs" style={{ color: themeColors.secondary }}>
              {formatHours(displayEstimated)} est / {formatHours(displayLogged)} log
            </span>
          )}
          {task.assigneeName && (
            <span className="text-xs truncate" style={{ color: themeColors.secondary }}>
              {task.assigneeName}
            </span>
          )}
        </div>
      </div>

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

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={() => {
          onDelete(task.id);
          setDeleteDialogOpen(false);
        }}
        title={t.projects.taskRow.deleteTitle}
        description={
          task.hasChildren
            ? t.projects.taskRow.deleteHasChildren
            : t.projects.taskRow.deleteConfirm.replace('{taskName}', task.title)
        }
        confirmText={t.projects.dialogs.deleteConfirm}
        variant="danger"
        themeColors={themeColors}
      />
    </>
  );
}
