// main timeline area with day headers, grid lines, and bars
// supports drag and drop to move events around

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { format, isSameDay, differenceInMinutes } from 'date-fns';
import { GanttGroup, GanttItem, GanttConfig, DateRange, GanttViewMode } from '../types';
import { CalendarEvent } from '../../../types';
import { isDayWeekend, isDayToday, calculateBarPosition } from '../utils';
import { TimelineBar } from './TimelineBar';
import { useGanttDrag } from '../hooks';

// all 24 hours for hour-based view
const HOURS = Array.from({ length: 24 }, (_, i) => i);

interface GanttTimelineProps {
  themeColors: { primary: string; secondary: string; background: string };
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
  // use hour-based layout for day and week views
  const isHourBasedView = viewMode === 'day' || viewMode === 'week';
  const timelineRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // dummy update handler if none provided
  const handleEventUpdate = useCallback(async (item: GanttItem, newStart: Date, newEnd: Date) => {
    if (onEventUpdate) {
      await onEventUpdate(item, newStart, newEnd);
    }
  }, [onEventUpdate]);

  // sync scroll with hour column when in hour-based view
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (onVerticalScroll && isHourBasedView) {
      onVerticalScroll(e.currentTarget.scrollTop);
    }
  };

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
      onScroll={handleScroll}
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
        {/* current time indicator - updates in real-time */}
        <CurrentTimeIndicator
          days={days}
          dayWidth={effectiveDayWidth}
          config={config}
          themeColors={themeColors}
          isHourBasedView={isHourBasedView}
        />

        {isHourBasedView ? (
          // hour-based view for day/week - shows 24 hour rows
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
          // group-based view for month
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

// real-time current time indicator
// shows both vertical line (current day) and horizontal line (current hour)
// updates every minute to stay in sync
function CurrentTimeIndicator({
  days,
  dayWidth,
  config,
  themeColors,
  isHourBasedView
}: {
  days: Date[];
  dayWidth: number;
  config: GanttConfig;
  themeColors: { primary: string };
  isHourBasedView: boolean;
}) {
  const [now, setNow] = useState(new Date());

  // update every minute to keep time accurate
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 60000); // 60 seconds

    return () => clearInterval(interval);
  }, []);

  const todayIndex = days.findIndex(d => isDayToday(d));
  if (todayIndex === -1) return null;

  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();

  // horizontal position - current time within today's column
  const timeProgress = (currentHour * 60 + currentMinutes) / (24 * 60);
  const verticalLineLeft = isHourBasedView
    ? todayIndex * dayWidth + 2  // left edge of today's column for hour view
    : todayIndex * dayWidth + dayWidth * timeProgress;  // proportional for month view

  // vertical position - based on current hour and minutes
  const horizontalLineTop = (currentHour + currentMinutes / 60) * config.rowHeight;

  return (
    <>
      {/* horizontal line - marks current time (only in hour-based view) */}
      {isHourBasedView && (
        <div
          className="absolute left-0 right-0 z-20 pointer-events-none flex items-center"
          style={{
            top: horizontalLineTop,
            height: 2
          }}
        >
          {/* time bubble on the left */}
          <div
            className="flex-shrink-0 px-1 py-0.5 rounded text-xs font-medium text-white"
            style={{
              backgroundColor: themeColors.primary,
              fontSize: 10,
              marginLeft: -2
            }}
          >
            {format(now, 'HH:mm')}
          </div>
          {/* horizontal line across the timeline */}
          <div
            className="flex-1 h-0.5"
            style={{
              backgroundColor: themeColors.primary,
              boxShadow: `0 0 4px ${themeColors.primary}60`
            }}
          />
        </div>
      )}
    </>
  );
}

// old simple today line for month view fallback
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

// background grid for each day (weekend shading, no vertical lines)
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

// hour-based grid for day and week views
// shows 24 rows (one per hour) with events positioned at their actual time
// supports drag and drop to reschedule events
function HourBasedGrid({
  days,
  dayWidth,
  config,
  themeColors,
  groups,
  selectedItem,
  onBarClick,
  onBarHover,
  onEventUpdate
}: {
  days: Date[];
  dayWidth: number;
  config: GanttConfig;
  themeColors: { primary: string; secondary: string; background: string };
  groups: GanttGroup[];
  selectedItem: GanttItem | null;
  onBarClick: (item: GanttItem) => void;
  onBarHover: (item: GanttItem | null, e?: React.MouseEvent) => void;
  onEventUpdate: (item: GanttItem, newStart: Date, newEnd: Date) => Promise<void>;
}) {
  // get all items from all groups
  const allItems = groups.flatMap(group => group.items);

  // set up drag and drop with snap preview
  const { isDragging, draggedItem, ghostPosition, dropPreview, containerRef, handleDragStart } = useGanttDrag({
    days,
    dayWidth,
    config,
    onEventUpdate,
    snapMinutes: 5 // snap to 15 min intervals for cleaner positioning
  });

  return (
    <div className="relative" ref={containerRef}>
      {/* horizontal hour lines and day column backgrounds */}
      {HOURS.map(hour => (
        <div
          key={hour}
          className="flex border-b"
          style={{
            height: config.rowHeight,
            borderColor: themeColors.secondary + '15'
          }}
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

      {/* event bars positioned by their actual time */}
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
              boxShadow: selectedItem?.id === item.id ? '0 0 8px rgba(0,0,0,0.3)' : '0 1px 2px rgba(0,0,0,0.1)',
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

      {/* drop preview - shows the snapped position where item will land */}
      {isDragging && draggedItem && dropPreview && (
        <>
          {/* vertical day column highlight - shows which day you're targeting */}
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

          {/* target slot indicator - shows exact position with time */}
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
            {/* time label badge - shows "10:30 - 11:45" */}
            <div
              className="absolute -top-6 left-0 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap"
              style={{
                backgroundColor: draggedItem.color,
                color: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}
            >
              {dropPreview.timeLabel}
            </div>
          </div>

          {/* ghost following cursor - semi-transparent version of the bar */}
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

// calculates where to place a bar based on its start hour and day
function calculateHourBasedPosition(
  item: GanttItem,
  days: Date[],
  dayWidth: number,
  config: GanttConfig
): { left: number; top: number; width: number; height: number } | null {
  // find which day column this item belongs to
  const dayIndex = days.findIndex(day => isSameDay(day, item.startDate));
  if (dayIndex === -1) return null;

  // calculate vertical position based on start hour
  const startHour = item.startDate.getHours();
  const startMinutes = item.startDate.getMinutes();
  const top = (startHour + startMinutes / 60) * config.rowHeight;

  // calculate height based on duration
  const durationMinutes = differenceInMinutes(item.endDate, item.startDate);
  const height = Math.max(20, (durationMinutes / 60) * config.rowHeight);

  // horizontal position based on day column
  const left = dayIndex * dayWidth + 2;
  const width = dayWidth - 4;

  return { left, top, width, height };
}
