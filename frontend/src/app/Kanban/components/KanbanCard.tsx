'use client';

import React from 'react';
import { Clock, User, AlertTriangle, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { formatHours, calculateProgress } from '@/types/planning';
import type { KanbanCardProps } from '../types';
import { getColumnByStatus } from '../types';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { useTheme } from '@/contexts/ThemeContext';

export default function KanbanCard({
  task,
  onEdit,
  onDelete,
  isDragging = false,
}: KanbanCardProps) {
  const { t } = useTranslation();
  const { themeColors } = useTheme();
  const progress = calculateProgress(task.loggedHours, task.estimatedHours);
  const columnConfig = getColumnByStatus(task.status);

  const formatDate = (dateStr: string | null): string => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      className={`
        rounded-lg border p-2.5 sm:p-3 cursor-grab active:cursor-grabbing
        transition-all duration-200
        ${isDragging ? 'opacity-50 rotate-2 scale-105 shadow-lg' : 'shadow-sm hover:shadow-md'}
        ${task.isAtRisk ? 'border-l-4 border-l-amber-500' : ''}
      `}
      style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
      draggable
    >
      <div className="flex items-start justify-between gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
        <h4 className="font-medium text-xs sm:text-sm leading-tight flex-1" style={{ color: themeColors.primary }}>
          {task.title}
        </h4>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 hover:opacity-100"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreVertical className="h-4 w-4" style={{ color: themeColors.secondary }} />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-32 p-1" align="end">
            <button
              onClick={() => onEdit(task)}
              className="flex items-center gap-2 w-full px-2 py-1.5 text-sm rounded transition-colors"
              style={{ color: themeColors.primary }}
            >
              <Edit2 className="h-3.5 w-3.5" />
              {t.kanban.card.edit}
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="flex items-center gap-2 w-full px-2 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {t.kanban.card.delete}
            </button>
          </PopoverContent>
        </Popover>
      </div>

      {task.description && (
        <p className="text-xs mb-2 line-clamp-2" style={{ color: themeColors.secondary }}>
          {task.description}
        </p>
      )}

      {task.isAtRisk && (
        <div className="flex items-center gap-1 text-xs text-amber-600 mb-2">
          <AlertTriangle className="h-3 w-3" />
          <span>{t.kanban.card.atRisk}</span>
        </div>
      )}

      {task.estimatedHours && task.estimatedHours > 0 && (
        <div className="mb-2">
          <div className="flex justify-between text-xs mb-1" style={{ color: themeColors.secondary }}>
            <span>{formatHours(task.loggedHours)} / {formatHours(task.estimatedHours)}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: themeColors.border + '60' }}>
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progress}%`,
                backgroundColor: columnConfig.color,
              }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-xs" style={{ color: themeColors.secondary }}>
        <div className="flex items-center gap-3">
          {task.assigneeName && (
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span className="truncate max-w-[80px]">{task.assigneeName}</span>
            </div>
          )}
          {task.endDate && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{formatDate(task.endDate)}</span>
            </div>
          )}
        </div>

        {task.dependsOnIds.length > 0 && (
          <span title={t.kanban.card.dependsOn.replace('{count}', String(task.dependsOnIds.length))}>
            +{task.dependsOnIds.length} {t.kanban.card.dep}
          </span>
        )}
      </div>

      {task.hasChildren && (
        <div className="mt-1.5 sm:mt-2 pt-1.5 sm:pt-2 border-t text-xs" style={{ borderColor: themeColors.border, color: themeColors.secondary }}>
          {task.children.length === 1
            ? t.kanban.card.subtask.replace('{count}', '1')
            : t.kanban.card.subtaskPlural.replace('{count}', String(task.children.length))}
        </div>
      )}
    </div>
  );
}
