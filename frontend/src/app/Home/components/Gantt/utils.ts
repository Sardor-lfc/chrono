// helper functions for gantt chart

import {
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  differenceInDays,
  differenceInHours,
  format,
  isSameDay,
  isWeekend,
  addDays,
  subDays,
  isWithinInterval
} from 'date-fns';

import { CalendarEvent } from '../../types';
import { GanttItem, GanttGroup, DateRange, BarPosition, EntryType, GanttViewMode, GanttConfig } from './types';
import { ENTRY_TYPE_COLORS, GANTT_CONFIG } from './constants';

export function getTypeColor(type: EntryType | string): string {
  return ENTRY_TYPE_COLORS[type as EntryType] || '#6B7280';
}

// turn a calendar event into something the gantt can use
export function eventToGanttItem(event: CalendarEvent): GanttItem {
  const type = (event.resource?.type || 'activity') as EntryType;
  const data = event.resource?.data || {};

  return {
    id: String(event.id || Math.random()),
    title: event.title?.split('\n')[0] || 'Untitled',
    type,
    startDate: new Date(event.start),
    endDate: new Date(event.end),
    color: getTypeColor(type),
    status: data.status,
    project: data.project,
    description: event.resource?.description || data.description,
    originalEvent: event
  };
}

export function eventsToGanttItems(events: CalendarEvent[]): GanttItem[] {
  return events.map(eventToGanttItem);
}

// group by entry type (activity, client, etc)
export function groupItemsByType(items: GanttItem[]): GanttGroup[] {
  const groups: Record<string, GanttItem[]> = {
    activity: [],
    client: [],
    project: [],
    task: [],
    session: []
  };

  items.forEach(item => {
    if (groups[item.type]) {
      groups[item.type].push(item);
    }
  });

  return Object.entries(groups)
    .filter(([, items]) => items.length > 0)
    .map(([type, items]) => ({
      id: type,
      name: getTypeName(type as EntryType),
      type: type as EntryType,
      color: getTypeColor(type),
      items: items.sort((a, b) => a.startDate.getTime() - b.startDate.getTime()),
      isCollapsed: false
    }));
}

export function groupItemsByProject(items: GanttItem[]): GanttGroup[] {
  const groups: Record<string, GanttItem[]> = {};

  items.forEach(item => {
    const projectName = item.project || 'No Project';
    if (!groups[projectName]) {
      groups[projectName] = [];
    }
    groups[projectName].push(item);
  });

  return Object.entries(groups).map(([name, items]) => ({
    id: name,
    name,
    type: 'project' as EntryType,
    color: items[0]?.color || '#6B7280',
    items: items.sort((a, b) => a.startDate.getTime() - b.startDate.getTime()),
    isCollapsed: false
  }));
}

export function groupItemsByDate(items: GanttItem[]): GanttGroup[] {
  const groups: Record<string, GanttItem[]> = {};

  items.forEach(item => {
    const dateKey = format(item.startDate, 'yyyy-MM-dd');
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(item);
  });

  return Object.entries(groups)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dateKey, items]) => ({
      id: dateKey,
      name: format(new Date(dateKey), 'EEEE, MMMM d'),
      type: 'activity' as EntryType,
      color: '#6B7280',
      items: items.sort((a, b) => a.startDate.getTime() - b.startDate.getTime()),
      isCollapsed: false
    }));
}

export function getTypeName(type: EntryType): string {
  const names: Record<EntryType, string> = {
    activity: 'Activities',
    client: 'Clients',
    project: 'Projects',
    task: 'Tasks',
    session: 'Sessions',
    planning_task: 'Planning Tasks'
  };
  return names[type] || type;
}

// figure out what dates to show based on view mode
export function getDateRange(currentDate: Date, viewMode: GanttViewMode): DateRange {
  switch (viewMode) {
    case 'day':
      return {
        start: startOfDay(currentDate),
        end: endOfDay(currentDate)
      };
    case 'week':
      return {
        start: startOfWeek(currentDate, { weekStartsOn: 1 }),
        end: endOfWeek(currentDate, { weekStartsOn: 1 })
      };
    case 'month':
    default:
      return {
        start: startOfMonth(currentDate),
        end: endOfMonth(currentDate)
      };
  }
}

export function getDaysInRange(range: DateRange): Date[] {
  return eachDayOfInterval({ start: range.start, end: range.end });
}

// the important one - figures out where to draw a bar
export function calculateBarPosition(
  item: GanttItem,
  range: DateRange,
  config: GanttConfig = GANTT_CONFIG
): BarPosition | null {
  const rangeStart = range.start.getTime();
  const rangeEnd = range.end.getTime();
  const itemStart = item.startDate.getTime();
  const itemEnd = item.endDate.getTime();

  // not in view, skip it
  if (itemEnd < rangeStart || itemStart > rangeEnd) {
    return null;
  }

  // clamp to what's visible
  const visibleStart = Math.max(itemStart, rangeStart);
  const visibleEnd = Math.min(itemEnd, rangeEnd);

  const totalDays = differenceInDays(range.end, range.start) + 1;
  const startOffset = differenceInDays(new Date(visibleStart), range.start);
  const duration = Math.max(1, differenceInDays(new Date(visibleEnd), new Date(visibleStart)) + 1);

  // same day events need special handling - use hours instead of days
  if (isSameDay(item.startDate, item.endDate)) {
    const hours = differenceInHours(item.endDate, item.startDate);
    const hourWidth = config.dayWidth / 24;
    const startHour = item.startDate.getHours() + item.startDate.getMinutes() / 60;

    return {
      left: startOffset * config.dayWidth + startHour * hourWidth,
      width: Math.max(config.minBarWidth, hours * hourWidth),
      top: 0
    };
  }

  return {
    left: startOffset * config.dayWidth,
    width: Math.max(config.minBarWidth, duration * config.dayWidth - 4),
    top: 0
  };
}

export function filterBySearch(items: GanttItem[], query: string): GanttItem[] {
  if (!query.trim()) return items;

  const lowerQuery = query.toLowerCase();
  return items.filter(item =>
    item.title.toLowerCase().includes(lowerQuery) ||
    item.project?.toLowerCase().includes(lowerQuery) ||
    item.description?.toLowerCase().includes(lowerQuery)
  );
}

export function filterByTypes(items: GanttItem[], types: EntryType[]): GanttItem[] {
  if (types.length === 0) return items;
  return items.filter(item => types.includes(item.type));
}

export function filterByDateRange(items: GanttItem[], range: DateRange | null): GanttItem[] {
  if (!range) return items;

  return items.filter(item =>
    isWithinInterval(item.startDate, { start: range.start, end: range.end }) ||
    isWithinInterval(item.endDate, { start: range.start, end: range.end }) ||
    (item.startDate <= range.start && item.endDate >= range.end)
  );
}

export function isDayWeekend(date: Date): boolean {
  return isWeekend(date);
}

export function isDayToday(date: Date): boolean {
  return isSameDay(date, new Date());
}

export function formatTime(date: Date): string {
  return format(date, 'HH:mm');
}

export function formatDate(date: Date): string {
  return format(date, 'MMM d, yyyy');
}

export function formatDateRange(start: Date, end: Date): string {
  if (isSameDay(start, end)) {
    return `${format(start, 'MMM d')} ${formatTime(start)} - ${formatTime(end)}`;
  }
  return `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`;
}

export function getDurationText(start: Date, end: Date): string {
  const hours = differenceInHours(end, start);
  if (hours < 24) {
    return `${hours}h`;
  }
  const days = differenceInDays(end, start);
  return `${days}d`;
}

export function navigatePrev(date: Date, viewMode: GanttViewMode): Date {
  switch (viewMode) {
    case 'day':
      return subDays(date, 1);
    case 'week':
      return subDays(date, 7);
    case 'month':
      return subDays(date, 30);
    default:
      return subDays(date, 7);
  }
}

export function navigateNext(date: Date, viewMode: GanttViewMode): Date {
  switch (viewMode) {
    case 'day':
      return addDays(date, 1);
    case 'week':
      return addDays(date, 7);
    case 'month':
      return addDays(date, 30);
    default:
      return addDays(date, 7);
  }
}

export function getTotalItemsCount(groups: GanttGroup[]): number {
  return groups.reduce((sum, group) => sum + group.items.length, 0);
}

export function getItemsForDay(items: GanttItem[], day: Date): GanttItem[] {
  return items.filter(item =>
    isSameDay(item.startDate, day) ||
    isSameDay(item.endDate, day) ||
    (item.startDate < day && item.endDate > day)
  );
}
