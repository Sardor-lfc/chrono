// weekend shading behind the month view

import React from 'react';
import { isDayWeekend } from '../utils';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface GridLinesProps {
  days: Date[];
  dayWidth: number;
  themeColors: ThemeColors;
}

export function GridLines({ days, dayWidth, themeColors }: GridLinesProps) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {days.map((day, index) => (
        <div
          key={index}
          className="absolute top-0 bottom-0"
          style={{
            left: index * dayWidth,
            width: dayWidth,
            backgroundColor: isDayWeekend(day) ? themeColors.secondary + '05' : 'transparent'
          }}
        />
      ))}
    </div>
  );
}
