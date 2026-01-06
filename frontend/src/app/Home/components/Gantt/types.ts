// types for the gantt chart

import { CalendarEvent } from '../../types';

export type EntryType = 'activity' | 'client' | 'project' | 'task' | 'session' | 'planning_task';

export type GanttViewMode = 'day' | 'week' | 'month';

export type GanttGroupMode = 'type' | 'project' | 'date' | 'status';

// single bar in the chart
export interface GanttItem {
  id: string;
  title: string;
  type: EntryType;
  startDate: Date;
  endDate: Date;
  color: string;
  progress?: number;
  status?: string;
  project?: string;
  description?: string;
  originalEvent: CalendarEvent;
}

// row group in sidebar
export interface GanttGroup {
  id: string;
  name: string;
  type: EntryType;
  color: string;
  items: GanttItem[];
  isCollapsed: boolean;
}

export interface DateRange {
  start: Date;
  end: Date;
}

// where to render a bar
export interface BarPosition {
  left: number;
  width: number;
  top: number;
}

export interface GanttFilters {
  types: EntryType[];
  searchQuery: string;
  dateRange: DateRange | null;
  status: string | null;
  project: string | null;
}

export interface GanttViewProps {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
  onRefresh?: () => void;
}

export interface TooltipData {
  item: GanttItem;
  position: { x: number; y: number };
}

export interface GanttConfig {
  dayWidth: number;
  rowHeight: number;
  headerHeight: number;
  sidebarWidth: number;
  minBarWidth: number;
}
