// manages all gantt chart state in one place
// keeps the main component clean

import { useState, useEffect, useMemo, useCallback } from 'react';
import { GanttViewMode, GanttGroupMode, EntryType, GanttItem, TooltipData } from '../types';
import { CalendarEvent } from '../../../types';
import {
  GANTT_CONFIG,
  ZOOM_LEVELS,
  DEFAULT_VISIBLE_TYPES
} from '../constants';
import {
  eventsToGanttItems,
  groupItemsByType,
  groupItemsByProject,
  groupItemsByDate,
  getDateRange,
  getDaysInRange,
  filterBySearch,
  filterByTypes,
  navigatePrev,
  navigateNext
} from '../utils';

interface UseGanttStateProps {
  events: CalendarEvent[];
  currentDate: Date;
}

export function useGanttState({ events, currentDate }: UseGanttStateProps) {
  // view settings
  const [viewDate, setViewDate] = useState(currentDate);
  const [viewMode, setViewMode] = useState<GanttViewMode>('week');
  const [groupMode, setGroupMode] = useState<GanttGroupMode>('type');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // filters
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleTypes, setVisibleTypes] = useState<EntryType[]>(DEFAULT_VISIBLE_TYPES);

  // ui state
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());
  const [selectedItem, setSelectedItem] = useState<GanttItem | null>(null);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);

  // sync with parent when date changes
  useEffect(() => {
    setViewDate(currentDate);
  }, [currentDate]);

  // config with zoom applied
  const config = useMemo(() => ({
    ...GANTT_CONFIG,
    dayWidth: ZOOM_LEVELS[zoomLevel].dayWidth
  }), [zoomLevel]);

  // date range for current view
  const dateRange = useMemo(() => getDateRange(viewDate, viewMode), [viewDate, viewMode]);
  const days = useMemo(() => getDaysInRange(dateRange), [dateRange]);

  // filter and convert events
  const ganttItems = useMemo(() => {
    let items = eventsToGanttItems(events);
    items = filterByTypes(items, visibleTypes);
    items = filterBySearch(items, searchQuery);
    return items;
  }, [events, visibleTypes, searchQuery]);

  // group items based on current mode
  const groups = useMemo(() => {
    switch (groupMode) {
      case 'project':
        return groupItemsByProject(ganttItems);
      case 'date':
        return groupItemsByDate(ganttItems);
      case 'type':
      default:
        return groupItemsByType(ganttItems);
    }
  }, [ganttItems, groupMode]);

  // toggle a group open/closed
  const toggleGroup = useCallback((groupId: string) => {
    setCollapsedGroups(prev => {
      const next = new Set(prev);
      if (next.has(groupId)) {
        next.delete(groupId);
      } else {
        next.add(groupId);
      }
      return next;
    });
  }, []);

  // toggle visibility of an entry type
  const toggleType = useCallback((type: EntryType) => {
    setVisibleTypes(prev => {
      if (prev.includes(type)) {
        return prev.filter(t => t !== type);
      }
      return [...prev, type];
    });
  }, []);

  // bar click/hover handlers
  const handleBarClick = useCallback((item: GanttItem) => {
    setSelectedItem(item);
  }, []);

  const handleBarHover = useCallback((item: GanttItem | null, e?: React.MouseEvent) => {
    if (item && e) {
      setTooltip({ item, position: { x: e.clientX, y: e.clientY } });
    } else {
      setTooltip(null);
    }
  }, []);

  // navigation
  const handlePrev = useCallback(() => {
    setViewDate(prev => navigatePrev(prev, viewMode));
  }, [viewMode]);

  const handleNext = useCallback(() => {
    setViewDate(prev => navigateNext(prev, viewMode));
  }, [viewMode]);

  const handleToday = useCallback(() => {
    setViewDate(new Date());
  }, []);

  // zoom controls
  const handleZoomIn = useCallback(() => {
    setZoomLevel(prev => Math.min(prev + 1, ZOOM_LEVELS.length - 1));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel(prev => Math.max(prev - 1, 0));
  }, []);

  const closeDetails = useCallback(() => {
    setSelectedItem(null);
  }, []);

  const toggleFilters = useCallback(() => {
    setShowFilters(prev => !prev);
  }, []);

  return {
    // state
    viewDate,
    viewMode,
    groupMode,
    zoomLevel,
    showFilters,
    searchQuery,
    visibleTypes,
    collapsedGroups,
    selectedItem,
    tooltip,

    // computed
    config,
    dateRange,
    days,
    groups,

    // setters
    setViewMode,
    setGroupMode,
    setSearchQuery,

    // actions
    toggleGroup,
    toggleType,
    handleBarClick,
    handleBarHover,
    handlePrev,
    handleNext,
    handleToday,
    handleZoomIn,
    handleZoomOut,
    closeDetails,
    toggleFilters
  };
}
