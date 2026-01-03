// shows 24 hours on the left side for day and week views
// helps users see what time of day events are scheduled

import React, { forwardRef } from 'react';
import { GanttConfig } from '../types';

interface HourColumnProps {
  themeColors: { primary: string; secondary: string; background: string };
  config: GanttConfig;
}

// all 24 hours of the day
const HOURS = Array.from({ length: 24 }, (_, i) => i);

export const HourColumn = forwardRef<HTMLDivElement, HourColumnProps>(
  function HourColumn({ themeColors, config }, ref) {
    return (
      <div
        ref={ref}
        className="flex-shrink-0 border-r overflow-y-auto overflow-x-hidden"
        style={{
          width: 60,
          borderColor: themeColors.secondary + '30',
          backgroundColor: themeColors.background
        }}
      >
        {/* header to align with timeline header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-center border-b"
          style={{
            height: config.headerHeight,
            backgroundColor: themeColors.background,
            borderColor: themeColors.secondary + '30'
          }}
        >
          <span className="text-xs font-medium" style={{ color: themeColors.secondary }}>
            Time
          </span>
        </div>

        {/* 24 hour rows */}
        <div>
          {HOURS.map(hour => (
            <div
              key={hour}
              className="flex items-center justify-center border-b"
              style={{
                height: config.rowHeight,
                borderColor: themeColors.secondary + '15'
              }}
            >
              <span
                className="text-xs font-medium"
                style={{ color: themeColors.secondary }}
              >
                {formatHour(hour)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

// format hour as 24-hour time
function formatHour(hour: number): string {
  const h = hour.toString().padStart(2, '0');
  return `${h}:00`;
}
