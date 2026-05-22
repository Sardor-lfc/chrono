// main timeline area: day headers, grid, and bars
// month view shows grouped bars, day/week views show an hour grid with drag and drop

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { GanttGroup, GanttItem, GanttConfig, DateRange, GanttViewMode } from '../types';
import { CalendarEvent } from '../../../types';
import { DayHeaders } from './DayHeaders';
import { CurrentTimeIndicator } from './CurrentTimeIndicator';
import { GridLines } from './GridLines';
import { GroupBars } from './GroupBars';
import { HourBasedGrid } from './HourBasedGrid';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface GanttTimelineProps {
  themeColors: ThemeColors;
  config: GanttConfig;
  days: Date[];
  dateRange: DateRange;
  groups: GanttGroup[];
  collapsedGroups: Set<string>;
  selectedItem: GanttItem | null;
  viewMode: GanttViewMode;
  onBarClick: (item: GanttItem) => void;
  onBarHover: (item: GanttItem | null, e?: React.MouseEvent) => void;
  onEditEvent: (event: CalendarEvent) => void;
  onEventUpdate?: (item: GanttItem, newStart: Date, newEnd: Date) => Promise<void>;
  onVerticalScroll?: (scrollTop: number) => void;
}

export function GanttTimeline({
  themeColors,
  config,
  days,
  dateRange,
  groups,
  collapsedGroups,
  selectedItem,
  viewMode,
  onBarClick,
  onBarHover,
  onEditEvent,
  onEventUpdate,
  onVerticalScroll
}: GanttTimelineProps) {
  const isHourBasedView = viewMode === 'day' || viewMode === 'week';
  const timelineRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const handleEventUpdate = useCallback(async (item: GanttItem, newStart: Date, newEnd: Date) => {
    if (onEventUpdate) {
      await onEventUpdate(item, newStart, newEnd);
    }
  }, [onEventUpdate]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (onVerticalScroll && isHourBasedView) {
      onVerticalScroll(e.currentTarget.scrollTop);
    }
  };

  useEffect(() => {
    if (!timelineRef.current) return;

    const updateWidth = () => {
      if (timelineRef.current) {
        setContainerWidth(timelineRef.current.clientWidth);
      }
    };

    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(timelineRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // stretch days to fill the container when there's extra room, otherwise use the configured width
  const minTimelineWidth = days.length * config.dayWidth;
  const effectiveDayWidth = containerWidth > minTimelineWidth
    ? containerWidth / days.length
    : config.dayWidth;
  const timelineWidth = days.length * effectiveDayWidth;

  useEffect(() => {
    if (todayRef.current && timelineRef.current) {
      const todayLeft = todayRef.current.offsetLeft;
      const width = timelineRef.current.clientWidth;
      timelineRef.current.scrollLeft = Math.max(0, todayLeft - width / 3);
    }
  }, [days]);

  const handleItemClick = (item: GanttItem) => {
    onBarClick(item);
    onEditEvent(item.originalEvent);
  };

  return (
    <div
      ref={timelineRef}
      className="flex-1 overflow-x-auto overflow-y-auto"
      style={{ backgroundColor: themeColors.background }}
      onScroll={handleScroll}
    >
      <DayHeaders
        days={days}
        dayWidth={effectiveDayWidth}
        config={config}
        themeColors={themeColors}
        todayRef={todayRef}
        timelineWidth={timelineWidth}
      />

      <div style={{ width: timelineWidth, position: 'relative' }}>
        <CurrentTimeIndicator
          days={days}
          dayWidth={effectiveDayWidth}
          config={config}
          themeColors={themeColors}
          isHourBasedView={isHourBasedView}
        />

        {isHourBasedView ? (
          <HourBasedGrid
            days={days}
            dayWidth={effectiveDayWidth}
            config={config}
            themeColors={themeColors}
            groups={groups}
            selectedItem={selectedItem}
            onBarClick={handleItemClick}
            onBarHover={onBarHover}
            onEventUpdate={handleEventUpdate}
          />
        ) : (
          <>
            <GridLines days={days} dayWidth={effectiveDayWidth} themeColors={themeColors} />
            {groups.map(group => (
              <GroupBars
                key={group.id}
                group={group}
                isCollapsed={collapsedGroups.has(group.id)}
                dateRange={dateRange}
                dayWidth={effectiveDayWidth}
                config={config}
                themeColors={themeColors}
                selectedItem={selectedItem}
                onBarClick={handleItemClick}
                onBarHover={onBarHover}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
