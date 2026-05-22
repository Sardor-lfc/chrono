// bars for a single group in the month view

import React from 'react';
import { GanttGroup, GanttItem, GanttConfig, DateRange } from '../types';
import { calculateBarPosition } from '../utils';
import { TimelineBar } from './TimelineBar';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface GroupBarsProps {
  group: GanttGroup;
  isCollapsed: boolean;
  dateRange: DateRange;
  dayWidth: number;
  config: GanttConfig;
  themeColors: ThemeColors;
  selectedItem: GanttItem | null;
  onBarClick: (item: GanttItem) => void;
  onBarHover: (item: GanttItem | null, e?: React.MouseEvent) => void;
}

export function GroupBars({
  group,
  isCollapsed,
  dateRange,
  dayWidth,
  config,
  themeColors,
  selectedItem,
  onBarClick,
  onBarHover
}: GroupBarsProps) {
  const effectiveConfig = { ...config, dayWidth };

  return (
    <div>
      {/* spacer for the group header row */}
      <div style={{ height: 36 }} />

      {!isCollapsed && group.items.map(item => {
        const barPos = calculateBarPosition(item, dateRange, effectiveConfig);

        // keep an empty row so spacing stays aligned when a bar is off-screen
        if (!barPos) {
          return <div key={item.id} style={{ height: config.rowHeight }} />;
        }

        return (
          <div
            key={item.id}
            className="relative flex items-center"
            style={{ height: config.rowHeight }}
          >
            <TimelineBar
              item={item}
              barPosition={barPos}
              config={config}
              isSelected={selectedItem?.id === item.id}
              themeColors={themeColors}
              onClick={() => onBarClick(item)}
              onMouseEnter={e => onBarHover(item, e)}
              onMouseLeave={() => onBarHover(null)}
            />
          </div>
        );
      })}
    </div>
  );
}
