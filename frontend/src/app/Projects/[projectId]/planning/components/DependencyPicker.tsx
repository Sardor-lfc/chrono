'use client';

import { useMemo } from 'react';
import { X, Link2 } from 'lucide-react';
import { Label } from '@/components/ui/label';
import type { PlanningTask } from '@/types';

interface DependencyPickerProps {
  task: PlanningTask | null;
  allTasks: PlanningTask[];
  selected: number[];
  onToggle: (taskId: number) => void;
  themeColors: {
    primary: string;
    secondary: string;
    border: string;
    cardBg: string;
  };
}

function getDescendantIds(taskId: number, allTasks: PlanningTask[]): number[] {
  const children = allTasks.filter(t => t.parentTaskId === taskId);
  return children.flatMap(c => [c.id, ...getDescendantIds(c.id, allTasks)]);
}

export default function DependencyPicker({
  task,
  allTasks,
  selected,
  onToggle,
  themeColors,
}: DependencyPickerProps) {
  // Figure out which tasks can be selected as dependencies
  const availableTasks = useMemo(() => {
    if (!task) return allTasks;

    const excludeIds = new Set([task.id, ...getDescendantIds(task.id, allTasks)]);
    const dependentIds = new Set(task.dependentIds || []);

    return allTasks.filter(t => !excludeIds.has(t.id) && !dependentIds.has(t.id));
  }, [task, allTasks]);

  const selectedTasks = useMemo(() => {
    return selected
      .map(id => allTasks.find(t => t.id === id))
      .filter(Boolean) as PlanningTask[];
  }, [selected, allTasks]);

  return (
    <div>
      <Label style={{ color: themeColors.primary }}>
        <Link2 className="w-4 h-4 inline mr-1" />
        Dependencies (This task depends on:)
      </Label>
      <p className="text-xs mb-2" style={{ color: themeColors.secondary }}>
        Select tasks that must be completed before this task can start
      </p>

      {availableTasks.length > 0 ? (
        <div
          className="border rounded-md max-h-40 overflow-y-auto"
          style={{ borderColor: themeColors.border }}
        >
          {availableTasks.map(t => (
            <label
              key={t.id}
              className="flex items-center gap-2 px-3 py-2 hover:bg-opacity-50 cursor-pointer"
              style={{
                backgroundColor: selected.includes(t.id)
                  ? `${themeColors.primary}20`
                  : 'transparent',
              }}
            >
              <input
                type="checkbox"
                checked={selected.includes(t.id)}
                onChange={() => onToggle(t.id)}
                className="rounded"
              />
              <span style={{ color: themeColors.primary }}>{t.title}</span>
              {t.endDate && (
                <span className="text-xs" style={{ color: themeColors.secondary }}>
                  (ends {t.endDate})
                </span>
              )}
            </label>
          ))}
        </div>
      ) : (
        <p className="text-sm p-3" style={{ color: themeColors.secondary }}>
          No other tasks available for dependencies
        </p>
      )}

      {selectedTasks.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {selectedTasks.map(t => (
            <span
              key={t.id}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs"
              style={{
                backgroundColor: `${themeColors.primary}20`,
                color: themeColors.primary,
              }}
            >
              {t.title}
              <button
                type="button"
                onClick={() => onToggle(t.id)}
                className="hover:opacity-70"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

interface DependentTasksProps {
  task: PlanningTask;
  allTasks: PlanningTask[];
  themeColors: {
    secondary: string;
    cardBg: string;
  };
}

export function DependentTasks({ task, allTasks, themeColors }: DependentTasksProps) {
  if (!task.dependentIds?.length) return null;

  const dependents = task.dependentIds
    .map(id => allTasks.find(t => t.id === id))
    .filter(Boolean) as PlanningTask[];

  if (!dependents.length) return null;

  return (
    <div>
      <Label style={{ color: themeColors.secondary }}>
        Tasks depending on this task:
      </Label>
      <div className="flex flex-wrap gap-2 mt-1">
        {dependents.map(t => (
          <span
            key={t.id}
            className="px-2 py-1 rounded-full text-xs"
            style={{
              backgroundColor: themeColors.cardBg,
              color: themeColors.secondary,
            }}
          >
            {t.title}
          </span>
        ))}
      </div>
    </div>
  );
}
