// shows 24 hours on the left side for day and week views
// helps users see what time of day events are scheduled

import React, { forwardRef, useState, useEffect } from 'react';
import { GanttConfig } from '../types';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface HourColumnProps {
  themeColors: ThemeColors;
  config: GanttConfig;
}

// all 24 hours of the day
const HOURS = Array.from({ length: 24 }, (_, i) => i);

export const HourColumn = forwardRef<HTMLDivElement, HourColumnProps>(
  function HourColumn({ themeColors, config }, ref) {
    const [now, setNow] = useState(new Date());

    // update every minute to keep time accurate
    useEffect(() => {
      const interval = setInterval(() => {
        setNow(new Date());
      }, 60000);

      return () => clearInterval(interval);
    }, []);

    const currentHour = now.getHours();
    const currentMinutes = now.getMinutes();

    // position of current time line
    const currentTimeTop = (currentHour + currentMinutes / 60) * config.rowHeight;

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

        {/* 24 hour rows with current time indicator */}
        <div className="relative">
          {HOURS.map(hour => {
            const isCurrentHour = hour === currentHour;

            return (
              <div
                key={hour}
                className="flex items-center justify-center border-b"
                style={{
                  height: config.rowHeight,
                  borderColor: themeColors.secondary + '15',
                  backgroundColor: isCurrentHour ? themeColors.primary + '10' : 'transparent'
                }}
              >
                <span
                  className="text-xs font-medium"
                  style={{
                    color: isCurrentHour ? themeColors.primary : themeColors.secondary
                  }}
                >
                  {formatHour(hour)}
                </span>
              </div>
            );
          })}

          {/* current time marker - small dot on the left edge */}
          <div
            className="absolute right-0 w-2 h-2 rounded-full z-10"
            style={{
              top: currentTimeTop - 4,
              backgroundColor: themeColors.primary,
              boxShadow: `0 0 4px ${themeColors.primary}`
            }}
          />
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
