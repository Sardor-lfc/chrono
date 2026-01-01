"use client";

// gantt chart - shows calendar events as a timeline

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { format, isSameDay } from 'date-fns';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  X,
  Search,
  Filter,
  Calendar,
  Clock,
  Layers,
  ZoomIn,
  ZoomOut,
  LayoutGrid,
  Activity,
  Users,
  FolderKanban,
  CheckSquare,
  Video,
  MoreHorizontal,
  Eye,
  EyeOff
} from 'lucide-react';

import { CalendarEvent } from '../../types';
import {
  GanttItem,
  GanttGroup,
  GanttViewMode,
  GanttGroupMode,
  TooltipData,
  EntryType,
  GanttViewProps
} from './types';
import {
  GANTT_CONFIG,
  ENTRY_TYPE_COLORS,
  ENTRY_TYPE_LABELS,
  VIEW_MODES,
  ZOOM_LEVELS,
  DEFAULT_VISIBLE_TYPES
} from './constants';
import {
  eventsToGanttItems,
  groupItemsByType,
  groupItemsByProject,
  groupItemsByDate,
  getDateRange,
  getDaysInRange,
  calculateBarPosition,
  filterBySearch,
  filterByTypes,
  isDayWeekend,
  isDayToday,
  formatTime,
  formatDate,
  formatDateRange,
  getDurationText,
  navigatePrev,
  navigateNext,
  getTotalItemsCount
} from './utils';

const TYPE_ICONS: Record<EntryType, React.ReactNode> = {
  activity: <Activity className="w-4 h-4" />,
  client: <Users className="w-4 h-4" />,
  project: <FolderKanban className="w-4 h-4" />,
  task: <CheckSquare className="w-4 h-4" />,
  session: <Video className="w-4 h-4" />
};

export default function GanttView({ events, currentDate, onEditEvent }: GanttViewProps) {
  const { themeColors } = useTheme();

  // view state
  const [viewDate, setViewDate] = useState(currentDate);
  const [viewMode, setViewMode] = useState<GanttViewMode>('week');
  const [groupMode, setGroupMode] = useState<GanttGroupMode>('type');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleTypes, setVisibleTypes] = useState<EntryType[]>(DEFAULT_VISIBLE_TYPES);
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());
  const [selectedItem, setSelectedItem] = useState<GanttItem | null>(null);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const timelineRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);

  // apply zoom to config
  const config = useMemo(() => ({
    ...GANTT_CONFIG,
    dayWidth: ZOOM_LEVELS[zoomLevel].dayWidth
  }), [zoomLevel]);

  const dateRange = useMemo(() => getDateRange(viewDate, viewMode), [viewDate, viewMode]);
  const days = useMemo(() => getDaysInRange(dateRange), [dateRange]);

  // convert events and apply filters
  const ganttItems = useMemo(() => {
    let items = eventsToGanttItems(events);
    items = filterByTypes(items, visibleTypes);
    items = filterBySearch(items, searchQuery);
    return items;
  }, [events, visibleTypes, searchQuery]);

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

  // scroll to today when view changes
  useEffect(() => {
    if (todayRef.current && timelineRef.current) {
      const todayLeft = todayRef.current.offsetLeft;
      const containerWidth = timelineRef.current.clientWidth;
      timelineRef.current.scrollLeft = Math.max(0, todayLeft - containerWidth / 3);
    }
  }, [viewDate, viewMode]);

  // sync with parent date
  useEffect(() => {
    setViewDate(currentDate);
  }, [currentDate]);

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

  const toggleType = useCallback((type: EntryType) => {
    setVisibleTypes(prev => {
      if (prev.includes(type)) {
        return prev.filter(t => t !== type);
      }
      return [...prev, type];
    });
  }, []);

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

  const handlePrev = useCallback(() => {
    setViewDate(prev => navigatePrev(prev, viewMode));
  }, [viewMode]);

  const handleNext = useCallback(() => {
    setViewDate(prev => navigateNext(prev, viewMode));
  }, [viewMode]);

  const handleToday = useCallback(() => {
    setViewDate(new Date());
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoomLevel(prev => Math.min(prev + 1, ZOOM_LEVELS.length - 1));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel(prev => Math.max(prev - 1, 0));
  }, []);

  const timelineWidth = days.length * config.dayWidth;
  const totalItems = getTotalItemsCount(groups);

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ backgroundColor: themeColors.background }}>
      {/* header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: themeColors.secondary + '30' }}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5" style={{ color: themeColors.primary }} />
            <h2 className="text-lg font-semibold" style={{ color: themeColors.primary }}>
              Timeline
            </h2>
          </div>
          <Badge
            className="text-xs"
            style={{ backgroundColor: themeColors.primary + '15', color: themeColors.primary }}
          >
            {totalItems} items
          </Badge>
        </div>

        {/* date nav */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handlePrev}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div
            className="min-w-[180px] text-center font-medium px-3 py-1.5 rounded-md"
            style={{ backgroundColor: themeColors.secondary + '10', color: themeColors.primary }}
          >
            {format(dateRange.start, 'MMM d')} - {format(dateRange.end, 'MMM d, yyyy')}
          </div>
          <Button variant="outline" size="sm" onClick={handleNext}>
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleToday}>
            Today
          </Button>
        </div>

        {/* view controls */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-lg p-1"
            style={{ backgroundColor: themeColors.secondary + '15' }}
          >
            {VIEW_MODES.map(mode => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className="px-3 py-1 text-xs font-medium rounded-md transition-all"
                style={{
                  backgroundColor: viewMode === mode.id ? themeColors.primary : 'transparent',
                  color: viewMode === mode.id ? '#fff' : themeColors.secondary
                }}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {/* zoom */}
          <div className="flex items-center gap-1 ml-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomOut}
              disabled={zoomLevel === 0}
              className="h-8 w-8 p-0"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <span className="text-xs w-16 text-center" style={{ color: themeColors.secondary }}>
              {ZOOM_LEVELS[zoomLevel].label}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomIn}
              disabled={zoomLevel === ZOOM_LEVELS.length - 1}
              className="h-8 w-8 p-0"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="ml-2"
          >
            <Filter className="w-4 h-4 mr-1" />
            Filters
          </Button>
        </div>
      </div>

      {/* filter panel */}
      {showFilters && (
        <div
          className="flex items-center gap-4 px-4 py-3 border-b"
          style={{
            borderColor: themeColors.secondary + '30',
            backgroundColor: themeColors.secondary + '05'
          }}
        >
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4" style={{ color: themeColors.secondary }} />
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="px-3 py-1.5 text-sm border rounded-md w-56"
              style={{
                borderColor: themeColors.secondary + '40',
                backgroundColor: themeColors.background
              }}
            />
          </div>

          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4" style={{ color: themeColors.secondary }} />
            <select
              value={groupMode}
              onChange={e => setGroupMode(e.target.value as GanttGroupMode)}
              className="px-3 py-1.5 text-sm border rounded-md"
              style={{ borderColor: themeColors.secondary + '40' }}
            >
              <option value="type">Group by Type</option>
              <option value="project">Group by Project</option>
              <option value="date">Group by Date</option>
            </select>
          </div>

          {/* type toggles */}
          <div className="flex items-center gap-2 ml-4">
            <span className="text-xs" style={{ color: themeColors.secondary }}>Show:</span>
            {(Object.keys(ENTRY_TYPE_COLORS) as EntryType[]).map(type => (
              <button
                key={type}
                onClick={() => toggleType(type)}
                className="flex items-center gap-1 px-2 py-1 text-xs rounded-md transition-all"
                style={{
                  backgroundColor: visibleTypes.includes(type)
                    ? ENTRY_TYPE_COLORS[type] + '20'
                    : themeColors.secondary + '10',
                  color: visibleTypes.includes(type)
                    ? ENTRY_TYPE_COLORS[type]
                    : themeColors.secondary,
                  opacity: visibleTypes.includes(type) ? 1 : 0.6
                }}
              >
                {visibleTypes.includes(type) ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                {ENTRY_TYPE_LABELS[type]}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* sidebar */}
        <div
          className="flex-shrink-0 border-r overflow-y-auto"
          style={{
            width: config.sidebarWidth,
            borderColor: themeColors.secondary + '30'
          }}
        >
          <div
            className="sticky top-0 z-10 flex items-center justify-between px-4 border-b"
            style={{
              height: config.headerHeight,
              backgroundColor: themeColors.background,
              borderColor: themeColors.secondary + '30'
            }}
          >
            <span className="font-medium text-sm" style={{ color: themeColors.secondary }}>
              Items
            </span>
            <span className="text-xs" style={{ color: themeColors.secondary }}>
              {groups.length} groups
            </span>
          </div>

          {groups.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4">
              <Calendar className="w-12 h-12 mb-3" style={{ color: themeColors.secondary + '40' }} />
              <p className="text-sm text-center" style={{ color: themeColors.secondary }}>
                No items found for this period
              </p>
            </div>
          ) : (
            groups.map(group => {
              const isCollapsed = collapsedGroups.has(group.id);

              return (
                <div key={group.id}>
                  {/* group header */}
                  <div
                    className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-opacity-80 transition-colors"
                    style={{ backgroundColor: group.color + '12' }}
                    onClick={() => toggleGroup(group.id)}
                  >
                    {isCollapsed ? (
                      <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: group.color }} />
                    ) : (
                      <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: group.color }} />
                    )}
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: group.color }}
                    />
                    <span className="font-medium text-sm truncate" style={{ color: themeColors.primary }}>
                      {group.name}
                    </span>
                    <span className="text-xs ml-auto flex-shrink-0" style={{ color: themeColors.secondary }}>
                      {group.items.length}
                    </span>
                  </div>

                  {/* items in group */}
                  {!isCollapsed && group.items.map(item => (
                    <div
                      key={item.id}
                      className="flex items-center gap-2 px-4 py-2 cursor-pointer transition-colors hover:bg-opacity-50"
                      style={{
                        height: config.rowHeight,
                        backgroundColor: selectedItem?.id === item.id ? themeColors.primary + '10' : 'transparent',
                        borderLeft: selectedItem?.id === item.id
                          ? `3px solid ${item.color}`
                          : '3px solid transparent'
                      }}
                      onClick={() => handleBarClick(item)}
                    >
                      <div className="flex-shrink-0" style={{ color: item.color }}>
                        {TYPE_ICONS[item.type]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm truncate" style={{ color: themeColors.primary }}>
                          {item.title}
                        </div>
                        <div className="text-xs truncate" style={{ color: themeColors.secondary }}>
                          {formatTime(item.startDate)} - {formatTime(item.endDate)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })
          )}
        </div>

        {/* timeline */}
        <div
          ref={timelineRef}
          className="flex-1 overflow-x-auto overflow-y-auto"
          style={{ backgroundColor: themeColors.background }}
        >
          {/* day headers */}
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
                    width: config.dayWidth,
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
                    style={{ color: isToday ? themeColors.primary : themeColors.primary }}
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

          {/* timeline body with bars */}
          <div style={{ width: timelineWidth, position: 'relative' }}>
            {/* today line */}
            {days.some(d => isDayToday(d)) && (
              <div
                className="absolute top-0 bottom-0 w-0.5 z-20 pointer-events-none"
                style={{
                  left: days.findIndex(d => isDayToday(d)) * config.dayWidth + config.dayWidth / 2,
                  backgroundColor: themeColors.primary,
                  boxShadow: `0 0 8px ${themeColors.primary}40`
                }}
              />
            )}

            {/* grid lines */}
            <div className="absolute inset-0 pointer-events-none">
              {days.map((day, index) => (
                <div
                  key={index}
                  className="absolute top-0 bottom-0 border-r"
                  style={{
                    left: index * config.dayWidth,
                    width: config.dayWidth,
                    backgroundColor: isDayWeekend(day) ? themeColors.secondary + '05' : 'transparent',
                    borderColor: themeColors.secondary + '15'
                  }}
                />
              ))}
            </div>

            {/* bars */}
            {groups.map(group => {
              const isCollapsed = collapsedGroups.has(group.id);

              return (
                <div key={group.id}>
                  <div style={{ height: 36 }} />

                  {!isCollapsed && group.items.map(item => {
                    const barPos = calculateBarPosition(item, dateRange, config);

                    if (!barPos) return <div key={item.id} style={{ height: config.rowHeight }} />;

                    return (
                      <div
                        key={item.id}
                        className="relative flex items-center"
                        style={{ height: config.rowHeight }}
                      >
                        <div
                          className="absolute rounded-md cursor-pointer transition-all hover:scale-[1.02] hover:shadow-lg"
                          style={{
                            left: barPos.left,
                            width: barPos.width,
                            height: config.rowHeight - 12,
                            backgroundColor: item.color,
                            border: selectedItem?.id === item.id
                              ? `2px solid ${themeColors.primary}`
                              : 'none',
                            boxShadow: selectedItem?.id === item.id
                              ? `0 4px 12px ${item.color}40`
                              : `0 2px 4px ${item.color}30`
                          }}
                          onClick={() => {
                            handleBarClick(item);
                            onEditEvent(item.originalEvent);
                          }}
                          onMouseEnter={e => handleBarHover(item, e)}
                          onMouseLeave={() => handleBarHover(null)}
                        >
                          <div className="absolute inset-0 flex items-center px-2 overflow-hidden">
                            <span className="text-xs font-medium text-white truncate drop-shadow-sm">
                              {item.title}
                            </span>
                          </div>

                          {barPos.width > 60 && (
                            <div
                              className="absolute right-1 top-1/2 -translate-y-1/2 text-xs px-1.5 py-0.5 rounded bg-white/20 text-white"
                            >
                              {getDurationText(item.startDate, item.endDate)}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* details panel */}
        {selectedItem && (
          <div
            className="flex-shrink-0 border-l overflow-y-auto"
            style={{
              width: 320,
              borderColor: themeColors.secondary + '30'
            }}
          >
            <div
              className="sticky top-0 flex items-center justify-between px-4 py-3 border-b"
              style={{
                backgroundColor: themeColors.background,
                borderColor: themeColors.secondary + '30'
              }}
            >
              <span className="font-semibold" style={{ color: themeColors.primary }}>
                Details
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelectedItem(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: themeColors.primary }}>
                  {selectedItem.title}
                </h3>
                <Badge
                  className="capitalize"
                  style={{
                    backgroundColor: selectedItem.color + '20',
                    color: selectedItem.color
                  }}
                >
                  {TYPE_ICONS[selectedItem.type]}
                  <span className="ml-1">{selectedItem.type}</span>
                </Badge>
              </div>

              <div
                className="p-3 rounded-lg space-y-2"
                style={{ backgroundColor: themeColors.secondary + '10' }}
              >
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4" style={{ color: themeColors.secondary }} />
                  <span style={{ color: themeColors.secondary }}>Date:</span>
                  <span style={{ color: themeColors.primary }}>
                    {formatDate(selectedItem.startDate)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4" style={{ color: themeColors.secondary }} />
                  <span style={{ color: themeColors.secondary }}>Time:</span>
                  <span style={{ color: themeColors.primary }}>
                    {formatTime(selectedItem.startDate)} - {formatTime(selectedItem.endDate)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MoreHorizontal className="w-4 h-4" style={{ color: themeColors.secondary }} />
                  <span style={{ color: themeColors.secondary }}>Duration:</span>
                  <span style={{ color: themeColors.primary }}>
                    {getDurationText(selectedItem.startDate, selectedItem.endDate)}
                  </span>
                </div>
              </div>

              {selectedItem.project && (
                <div>
                  <span className="text-sm" style={{ color: themeColors.secondary }}>Project</span>
                  <p className="text-sm font-medium mt-1" style={{ color: themeColors.primary }}>
                    {selectedItem.project}
                  </p>
                </div>
              )}

              {selectedItem.status && (
                <div>
                  <span className="text-sm" style={{ color: themeColors.secondary }}>Status</span>
                  <p className="text-sm font-medium mt-1" style={{ color: themeColors.primary }}>
                    {selectedItem.status}
                  </p>
                </div>
              )}

              {selectedItem.description && (
                <div>
                  <span className="text-sm" style={{ color: themeColors.secondary }}>Description</span>
                  <p className="text-sm mt-1" style={{ color: themeColors.primary }}>
                    {selectedItem.description}
                  </p>
                </div>
              )}

              <Button
                className="w-full mt-4"
                style={{ backgroundColor: themeColors.primary }}
                onClick={() => onEditEvent(selectedItem.originalEvent)}
              >
                Edit Item
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* tooltip on hover */}
      {tooltip && (
        <div
          className="fixed z-50 p-3 rounded-lg shadow-xl pointer-events-none"
          style={{
            left: tooltip.position.x + 12,
            top: tooltip.position.y + 12,
            backgroundColor: themeColors.background,
            border: `1px solid ${themeColors.secondary}30`,
            maxWidth: 280
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: tooltip.item.color }}
            />
            <span className="font-medium text-sm" style={{ color: themeColors.primary }}>
              {tooltip.item.title}
            </span>
          </div>
          <div className="space-y-1 text-xs" style={{ color: themeColors.secondary }}>
            <div>{formatDateRange(tooltip.item.startDate, tooltip.item.endDate)}</div>
            <div>Duration: {getDurationText(tooltip.item.startDate, tooltip.item.endDate)}</div>
            {tooltip.item.project && <div>Project: {tooltip.item.project}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
