// tooltip that follows cursor when hovering over bars

import React from 'react';
import { TooltipData } from '../types';
import { formatDateRange, getDurationText } from '../utils';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface GanttTooltipProps {
  data: TooltipData;
  themeColors: ThemeColors;
}

export function GanttTooltip({ data, themeColors }: GanttTooltipProps) {
  const { item, position } = data;

  return (
    <div
      className="fixed z-50 p-2 sm:p-3 rounded-lg shadow-xl pointer-events-none"
      style={{
        left: position.x + 12,
        top: position.y + 12,
        backgroundColor: themeColors.background,
        border: `1px solid ${themeColors.secondary}30`,
        maxWidth: 280
      }}
    >
      {/* title with color dot */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span className="font-medium text-sm" style={{ color: themeColors.primary }}>
          {item.title}
        </span>
      </div>

      {/* info lines */}
      <div className="space-y-1 text-xs" style={{ color: themeColors.secondary }}>
        <div>{formatDateRange(item.startDate, item.endDate)}</div>
        <div>Duration: {getDurationText(item.startDate, item.endDate)}</div>
        {item.project && <div>Project: {item.project}</div>}
      </div>
    </div>
  );
}
