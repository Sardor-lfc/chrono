// live "now" marker - a horizontal line at the current time, updated every minute

import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { GanttConfig } from '../types';
import { isDayToday } from '../utils';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface CurrentTimeIndicatorProps {
  days: Date[];
  dayWidth: number;
  config: GanttConfig;
  themeColors: ThemeColors;
  isHourBasedView: boolean;
}

export function CurrentTimeIndicator({ days, dayWidth, config, themeColors, isHourBasedView }: CurrentTimeIndicatorProps) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const todayIndex = days.findIndex(d => isDayToday(d));
  if (todayIndex === -1) return null;

  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();
  const horizontalLineTop = (currentHour + currentMinutes / 60) * config.rowHeight;

  // the horizontal line only makes sense in the hour-based (day/week) views
  if (!isHourBasedView) return null;

  return (
    <div
      className="absolute left-0 right-0 z-20 pointer-events-none flex items-center"
      style={{ top: horizontalLineTop, height: 2 }}
    >
      <div
        className="flex-shrink-0 px-1 py-0.5 rounded text-xs font-medium text-white"
        style={{ backgroundColor: themeColors.primary, fontSize: 10, marginLeft: -2 }}
      >
        {format(now, 'HH:mm')}
      </div>
      <div
        className="flex-1 h-0.5"
        style={{
          backgroundColor: themeColors.primary,
          boxShadow: `0 0 4px ${themeColors.primary}60`
        }}
      />
    </div>
  );
}
