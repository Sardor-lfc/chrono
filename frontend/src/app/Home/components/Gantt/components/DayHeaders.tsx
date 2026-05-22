// sticky header row with the day columns

import React from 'react';
import { format } from 'date-fns';
import { GanttConfig } from '../types';
import { isDayWeekend, isDayToday } from '../utils';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface DayHeadersProps {
  days: Date[];
  dayWidth: number;
  config: GanttConfig;
  themeColors: ThemeColors;
  todayRef: React.RefObject<HTMLDivElement>;
  timelineWidth: number;
}

export function DayHeaders({ days, dayWidth, config, themeColors, todayRef, timelineWidth }: DayHeadersProps) {
  return (
    <div
      className="sticky top-0 z-10 flex border-b"
      style={{
        width: timelineWidth,
        height: config.headerHeight,
        backgroundColor: themeColors.background,
        borderColor: themeColors.secondary + '30'
      }}
    >
      {days.map((day, index) => {
        const isToday = isDayToday(day);
        const isWeekend = isDayWeekend(day);

        return (
          <div
            key={index}
            ref={isToday ? todayRef : undefined}
            className="flex flex-col items-center justify-center"
            style={{
              width: dayWidth,
              minWidth: config.dayWidth,
              backgroundColor: isToday
                ? themeColors.primary + '15'
                : isWeekend
                  ? themeColors.secondary + '08'
                  : 'transparent'
            }}
          >
            <span
              className="text-xs font-medium"
              style={{ color: isToday ? themeColors.primary : themeColors.secondary }}
            >
              {format(day, 'EEE')}
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: themeColors.primary }}
            >
              {format(day, 'd')}
            </span>
            <span
              className="text-xs"
              style={{ color: themeColors.secondary + '80' }}
            >
              {format(day, 'MMM')}
            </span>
          </div>
        );
      })}
    </div>
  );
}
