// hour-based grid for the day and week views
// 24 rows, one per hour, with events placed at their real time and draggable to reschedule

import React from 'react';
import { format, isSameDay, differenceInMinutes } from 'date-fns';
import { GanttGroup, GanttItem, GanttConfig } from '../types';
import { isDayWeekend } from '../utils';
import { useGanttDrag } from '../hooks';
import type { ThemeColors } from '@/contexts/ThemeContext';

const HOURS = Array.from({ length: 24 }, (_, i) => i);

interface HourBasedGridProps {
  days: Date[];
  dayWidth: number;
  config: GanttConfig;
  themeColors: ThemeColors;
  groups: GanttGroup[];
  selectedItem: GanttItem | null;
  onBarClick: (item: GanttItem) => void;
  onBarHover: (item: GanttItem | null, e?: React.MouseEvent) => void;
  onEventUpdate: (item: GanttItem, newStart: Date, newEnd: Date) => Promise<void>;
}

export function HourBasedGrid({
  days,
  dayWidth,
  config,
  themeColors,
  groups,
  selectedItem,
  onBarClick,
  onBarHover,
  onEventUpdate
}: HourBasedGridProps) {
  const allItems = groups.flatMap(group => group.items);

  const { isDragging, draggedItem, ghostPosition, dropPreview, containerRef, handleDragStart } = useGanttDrag({
    days,
    dayWidth,
    config,
    onEventUpdate,
    snapMinutes: 5
  });

  return (
    <div className="relative" ref={containerRef}>
      {HOURS.map(hour => (
        <div
          key={hour}
          className="flex border-b"
          style={{ height: config.rowHeight, borderColor: themeColors.secondary + '15' }}
        >
          {days.map((day, dayIndex) => (
            <div
              key={dayIndex}
              style={{
                width: dayWidth,
                backgroundColor: isDayWeekend(day) ? themeColors.secondary + '05' : 'transparent'
              }}
            />
          ))}
        </div>
      ))}

      {allItems.map(item => {
        const barInfo = calculateHourBasedPosition(item, days, dayWidth, config);
        if (!barInfo) return null;

        const isBeingDragged = draggedItem?.id === item.id;

        return (
          <div
            key={item.id}
            className="absolute rounded px-1 cursor-grab transition-all hover:brightness-110 select-none"
            style={{
              left: barInfo.left,
              top: barInfo.top,
              width: barInfo.width,
              height: barInfo.height,
              backgroundColor: item.color,
              border: selectedItem?.id === item.id ? '2px solid white' : 'none',
              boxShadow: selectedItem?.id === item.id ? '0 0 8px #0000004d' : '0 1px 2px #0000001a',
              zIndex: selectedItem?.id === item.id ? 10 : 1,
              opacity: isBeingDragged ? 0.4 : 1,
              cursor: isDragging ? 'grabbing' : 'grab'
            }}
            onClick={() => !isDragging && onBarClick(item)}
            onMouseDown={e => handleDragStart(e, item, barInfo.left, barInfo.top)}
            onMouseEnter={e => !isDragging && onBarHover(item, e)}
            onMouseLeave={() => !isDragging && onBarHover(null)}
          >
            <span className="text-xs text-white truncate block leading-tight pt-0.5">
              {item.title}
            </span>
            <span className="text-xs text-white/80 truncate block leading-tight">
              {format(item.startDate, 'HH:mm')}
            </span>
          </div>
        );
      })}

      {isDragging && draggedItem && dropPreview && (
        <>
          {/* highlight the day column you're dropping into */}
          <div
            className="absolute top-0 pointer-events-none"
            style={{
              left: dropPreview.dayIndex * dayWidth,
              width: dayWidth,
              height: 24 * config.rowHeight,
              backgroundColor: draggedItem.color + '10',
              borderLeft: `2px solid ${draggedItem.color}40`,
              borderRight: `2px solid ${draggedItem.color}40`,
              zIndex: 5
            }}
          />

          {/* snapped target slot with its time label */}
          <div
            className="absolute rounded pointer-events-none"
            style={{
              left: dropPreview.snappedLeft,
              top: dropPreview.snappedTop,
              width: dayWidth - 4,
              height: dropPreview.height,
              backgroundColor: draggedItem.color + '30',
              border: `2px dashed ${draggedItem.color}`,
              zIndex: 50
            }}
          >
            <div
              className="absolute -top-6 left-0 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap"
              style={{
                backgroundColor: draggedItem.color,
                color: 'white',
                boxShadow: '0 2px 4px #00000033'
              }}
            >
              {dropPreview.timeLabel}
            </div>
          </div>

          {/* ghost bar that follows the cursor */}
          {ghostPosition && (
            <div
              className="absolute rounded px-1 pointer-events-none"
              style={{
                left: ghostPosition.left,
                top: ghostPosition.top,
                width: dayWidth - 4,
                height: Math.max(20, (differenceInMinutes(draggedItem.endDate, draggedItem.startDate) / 60) * config.rowHeight),
                backgroundColor: draggedItem.color,
                opacity: 0.5,
                zIndex: 100
              }}
            >
              <span className="text-xs text-white truncate block leading-tight pt-0.5">
                {draggedItem.title}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function calculateHourBasedPosition(
  item: GanttItem,
  days: Date[],
  dayWidth: number,
  config: GanttConfig
): { left: number; top: number; width: number; height: number } | null {
  const dayIndex = days.findIndex(day => isSameDay(day, item.startDate));
  if (dayIndex === -1) return null;

  const startHour = item.startDate.getHours();
  const startMinutes = item.startDate.getMinutes();
  const top = (startHour + startMinutes / 60) * config.rowHeight;

  const durationMinutes = differenceInMinutes(item.endDate, item.startDate);
  const height = Math.max(20, (durationMinutes / 60) * config.rowHeight);

  const left = dayIndex * dayWidth + 2;
  const width = dayWidth - 4;

  return { left, top, width, height };
}
