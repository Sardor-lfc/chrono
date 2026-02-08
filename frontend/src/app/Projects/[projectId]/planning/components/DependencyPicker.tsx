'use client';

import { useMemo } from 'react';
import { X, Link2 } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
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
  const { t } = useTranslation();

  const availableTasks = useMemo(() => {
    if (!task) return allTasks;

    const excludeIds = new Set([task.id, ...getDescendantIds(task.id, allTasks)]);
    const dependentIds = new Set(task.dependentIds || []);

    return allTasks.filter(tsk => !excludeIds.has(tsk.id) && !dependentIds.has(tsk.id));
  }, [task, allTasks]);

  const selectedTasks = useMemo(() => {
    return selected
      .map(id => allTasks.find(tsk => tsk.id === id))
      .filter(Boolean) as PlanningTask[];
  }, [selected, allTasks]);

  return (
    <div>
      <Label style={{ color: themeColors.primary }}>
        <Link2 className="w-4 h-4 inline mr-1" />
        {t.projects.dependencies.label}
      </Label>
      <p className="text-xs mb-2" style={{ color: themeColors.secondary }}>
        {t.projects.dependencies.description}
      </p>

      {availableTasks.length > 0 ? (
        <div
          className="border rounded-md max-h-40 overflow-y-auto"
          style={{ borderColor: themeColors.border }}
        >
          {availableTasks.map(tsk => (
            <label
              key={tsk.id}
              className="flex items-center gap-2 px-3 py-2.5 sm:py-2 hover:bg-opacity-50 cursor-pointer text-sm"
              style={{
                backgroundColor: selected.includes(tsk.id)
                  ? `${themeColors.primary}20`
                  : 'transparent',
              }}
            >
              <input
                type="checkbox"
                checked={selected.includes(tsk.id)}
                onChange={() => onToggle(tsk.id)}
                className="rounded"
              />
              <span style={{ color: themeColors.primary }}>{tsk.title}</span>
              {tsk.endDate && (
                <span className="text-xs" style={{ color: themeColors.secondary }}>
                  ({t.projects.dependencies.ends.replace('{date}', tsk.endDate)})
                </span>
              )}
            </label>
          ))}
        </div>
      ) : (
        <p className="text-sm p-3" style={{ color: themeColors.secondary }}>
          {t.projects.dependencies.noTasksAvailable}
        </p>
      )}

      {selectedTasks.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {selectedTasks.map(tsk => (
            <span
              key={tsk.id}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs"
              style={{
                backgroundColor: `${themeColors.primary}20`,
                color: themeColors.primary,
              }}
            >
              {tsk.title}
              <button
                type="button"
                onClick={() => onToggle(tsk.id)}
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
  const { t } = useTranslation();
  if (!task.dependentIds?.length) return null;

  const dependents = task.dependentIds
    .map(id => allTasks.find(tsk => tsk.id === id))
    .filter(Boolean) as PlanningTask[];

  if (!dependents.length) return null;

  return (
    <div>
      <Label style={{ color: themeColors.secondary }}>
        {t.projects.dependencies.dependentTasks}
      </Label>
      <div className="flex flex-wrap gap-2 mt-1">
        {dependents.map(tsk => (
          <span
            key={tsk.id}
            className="px-2 py-1 rounded-full text-xs"
            style={{
              backgroundColor: themeColors.cardBg,
              color: themeColors.secondary,
            }}
          >
            {tsk.title}
          </span>
        ))}
      </div>
    </div>
  );
}
