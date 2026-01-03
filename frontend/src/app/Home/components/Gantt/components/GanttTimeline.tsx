// main timeline area with day headers, grid lines, and bars

import React, { useRef, useEffect, useState } from 'react';
import { format } from 'date-fns';
import { GanttGroup, GanttItem, GanttConfig, DateRange } from '../types';
import { CalendarEvent } from '../../../types';
import { isDayWeekend, isDayToday, calculateBarPosition } from '../utils';
import { TimelineBar } from './TimelineBar';

interface GanttTimelineProps {
  themeColors: { primary: string; secondary: string; background: string };
  config: GanttConfig;
  days: Date[];
  dateRange: DateRange;
  groups: GanttGroup[];
  collapsedGroups: Set<string>;
  selectedItem: GanttItem | null;
  onBarClick: (item: GanttItem) => void;
  onBarHover: (item: GanttItem | null, e?: React.MouseEvent) => void;
  onEditEvent: (event: CalendarEvent) => void;
}

export function GanttTimeline({
  themeColors,
  config,
  days,
  dateRange,
  groups,
  collapsedGroups,
  selectedItem,
  onBarClick,
  onBarHover,
  onEditEvent
}: GanttTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // watch container size changes so timeline can stretch to fill space
  useEffect(() => {
    if (!timelineRef.current) return;

    const updateWidth = () => {
      if (timelineRef.current) {
        setContainerWidth(timelineRef.current.clientWidth);
      }
    };

    // get initial width
    updateWidth();

    // listen for resize
    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(timelineRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  // calculate day width - stretch to fill container if needed
  // if container is wider than minimum required, days expand to fill the space
  const minTimelineWidth = days.length * config.dayWidth;
  const effectiveDayWidth = containerWidth > minTimelineWidth
    ? containerWidth / days.length
    : config.dayWidth;
  const timelineWidth = days.length * effectiveDayWidth;

  // scroll to today on mount or when view changes
  useEffect(() => {
    if (todayRef.current && timelineRef.current) {
      const todayLeft = todayRef.current.offsetLeft;
      const containerWidth = timelineRef.current.clientWidth;
      timelineRef.current.scrollLeft = Math.max(0, todayLeft - containerWidth / 3);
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
    >
      {/* day column headers */}
      <DayHeaders
        days={days}
        dayWidth={effectiveDayWidth}
        config={config}
        themeColors={themeColors}
        todayRef={todayRef}
        timelineWidth={timelineWidth}
      />

      {/* timeline body with grid and bars */}
      <div style={{ width: timelineWidth, position: 'relative' }}>
        <TodayLine days={days} dayWidth={effectiveDayWidth} themeColors={themeColors} />
        <GridLines days={days} dayWidth={effectiveDayWidth} themeColors={themeColors} />

        {/* render bars for each group */}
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
      </div>
    </div>
  );
}

// sticky header row with day columns
function DayHeaders({
  days,
  dayWidth,
  config,
  themeColors,
  todayRef,
  timelineWidth
}: {
  days: Date[];
  dayWidth: number;
  config: GanttConfig;
  themeColors: { primary: string; secondary: string; background: string };
  todayRef: React.RefObject<HTMLDivElement>;
  timelineWidth: number;
}) {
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
            className="flex flex-col items-center justify-center border-r"
            style={{
              width: dayWidth,
              minWidth: config.dayWidth,
              backgroundColor: isToday
                ? themeColors.primary + '15'
                : isWeekend
                  ? themeColors.secondary + '08'
                  : 'transparent',
              borderColor: themeColors.secondary + '20'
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

// vertical line marking today
function TodayLine({
  days,
  dayWidth,
  themeColors
}: {
  days: Date[];
  dayWidth: number;
  themeColors: { primary: string };
}) {
  const todayIndex = days.findIndex(d => isDayToday(d));
  if (todayIndex === -1) return null;

  return (
    <div
      className="absolute top-0 bottom-0 w-0.5 z-20 pointer-events-none"
      style={{
        left: todayIndex * dayWidth + dayWidth / 2,
        backgroundColor: themeColors.primary,
        boxShadow: `0 0 8px ${themeColors.primary}40`
      }}
    />
  );
}

// vertical grid lines for each day
function GridLines({
  days,
  dayWidth,
  themeColors
}: {
  days: Date[];
  dayWidth: number;
  themeColors: { secondary: string };
}) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {days.map((day, index) => (
        <div
          key={index}
          className="absolute top-0 bottom-0 border-r"
          style={{
            left: index * dayWidth,
            width: dayWidth,
            backgroundColor: isDayWeekend(day) ? themeColors.secondary + '05' : 'transparent',
            borderColor: themeColors.secondary + '15'
          }}
        />
      ))}
    </div>
  );
}

// bars for a single group
function GroupBars({
  group,
  isCollapsed,
  dateRange,
  dayWidth,
  config,
  themeColors,
  selectedItem,
  onBarClick,
  onBarHover
}: {
  group: GanttGroup;
  isCollapsed: boolean;
  dateRange: DateRange;
  dayWidth: number;
  config: GanttConfig;
  themeColors: { primary: string };
  selectedItem: GanttItem | null;
  onBarClick: (item: GanttItem) => void;
  onBarHover: (item: GanttItem | null, e?: React.MouseEvent) => void;
}) {
  // use stretched day width for bar position calculations
  const effectiveConfig = { ...config, dayWidth };

  return (
    <div>
      {/* spacer for group header row */}
      <div style={{ height: 36 }} />

      {/* render bars when group is expanded */}
      {!isCollapsed && group.items.map(item => {
        const barPos = calculateBarPosition(item, dateRange, effectiveConfig);

        // empty row placeholder if bar is outside visible range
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
