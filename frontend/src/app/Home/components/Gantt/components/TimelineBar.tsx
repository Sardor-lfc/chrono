// single bar on the timeline
// handles hover, click, and drag events

import React from 'react';
import { GanttItem, GanttConfig, BarPosition } from '../types';
import { getDurationText } from '../utils';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface TimelineBarProps {
  item: GanttItem;
  barPosition: BarPosition;
  config: GanttConfig;
  isSelected: boolean;
  isDragging?: boolean;
  themeColors: ThemeColors;
  onClick: () => void;
  onMouseEnter: (e: React.MouseEvent) => void;
  onMouseLeave: () => void;
  onDragStart?: (e: React.MouseEvent, item: GanttItem, left: number, top: number) => void;
}

export function TimelineBar({
  item,
  barPosition,
  config,
  isSelected,
  isDragging = false,
  themeColors,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onDragStart
}: TimelineBarProps) {
  const barHeight = config.rowHeight - 12;
  const showDuration = barPosition.width > 60;

  const handleMouseDown = (e: React.MouseEvent) => {
    // only left click starts drag
    if (e.button !== 0) return;
    onDragStart?.(e, item, barPosition.left, barPosition.top);
  };

  return (
    <div
      className="absolute rounded-md cursor-grab transition-all hover:scale-[1.02] hover:shadow-lg"
      style={{
        left: barPosition.left,
        width: barPosition.width,
        height: barHeight,
        backgroundColor: item.color,
        border: isSelected ? `2px solid ${themeColors.primary}` : 'none',
        boxShadow: isSelected
          ? `0 4px 12px ${item.color}40`
          : `0 2px 4px ${item.color}30`,
        opacity: isDragging ? 0.5 : 1,
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
      onClick={onClick}
      onMouseDown={handleMouseDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* title text */}
      <div className="absolute inset-0 flex items-center px-2 overflow-hidden">
        <span className="text-xs font-medium text-white truncate drop-shadow-sm">
          {item.title}
        </span>
      </div>

      {/* duration badge - only show if bar is wide enough */}
      {showDuration && (
        <div className="absolute right-1 top-1/2 -translate-y-1/2 text-xs px-1.5 py-0.5 rounded bg-white/20 text-white">
          {getDurationText(item.startDate, item.endDate)}
        </div>
      )}
    </div>
  );
}
