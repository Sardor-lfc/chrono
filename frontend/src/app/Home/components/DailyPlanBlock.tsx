"use client";

import React from 'react';
import { X } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface DailyPlanBlockProps {
  taskName: string;
  project: string;
  startTime: string;
  endTime: string;
  estimatedHours: number;
  priority: 'high' | 'medium' | 'low';
  reason: string;
  onRemove: () => void;
}

const priorityColors: Record<string, { bg: string; dot: string; text: string }> = {
  high: { bg: '#fef2f2', dot: '#ef4444', text: '#991b1b' },
  medium: { bg: '#fffbeb', dot: '#f59e0b', text: '#92400e' },
  low: { bg: '#f0fdf4', dot: '#22c55e', text: '#166534' }
};

export default function DailyPlanBlockCard({
  taskName,
  project,
  startTime,
  endTime,
  estimatedHours,
  priority,
  reason,
  onRemove
}: DailyPlanBlockProps) {
  const { themeColors } = useTheme();
  const isBreak = project === 'Break';
  const colors = priorityColors[priority] || priorityColors.medium;

  return (
    <div
      className="rounded-lg border p-3 relative group transition-all"
      style={{
        borderColor: isBreak ? themeColors.secondary + '30' : themeColors.secondary + '40',
        backgroundColor: isBreak ? themeColors.secondary + '08' : themeColors.background,
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-mono"
              style={{ color: themeColors.secondary }}
            >
              {startTime} – {endTime}
            </span>
            {!isBreak && (
              <span
                className="inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full"
                style={{ backgroundColor: colors.bg, color: colors.text }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full inline-block"
                  style={{ backgroundColor: colors.dot }}
                />
                {priority}
              </span>
            )}
          </div>

          <p
            className="text-sm font-medium truncate"
            style={{ color: isBreak ? themeColors.secondary : themeColors.primary }}
          >
            {taskName}
          </p>

          {!isBreak && (
            <>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className="text-xs px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: themeColors.accent + '15',
                    color: themeColors.accent
                  }}
                >
                  {project}
                </span>
                <span className="text-xs" style={{ color: themeColors.secondary }}>
                  {estimatedHours}h
                </span>
              </div>
              {reason && (
                <p
                  className="text-xs mt-1 line-clamp-2"
                  style={{ color: themeColors.secondary }}
                >
                  {reason}
                </p>
              )}
            </>
          )}
        </div>

        <button
          onClick={onRemove}
          className="sm:opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-red-50"
          title="Remove block"
        >
          <X className="h-3.5 w-3.5 text-red-400" />
        </button>
      </div>
    </div>
  );
}
