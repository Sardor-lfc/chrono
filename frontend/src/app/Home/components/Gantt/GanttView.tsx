"use client";

// gantt chart main component
// shows calendar events as a timeline with groups, filters, and details panel
// supports drag and drop to reschedule events

import React, { useRef, useCallback } from 'react';
import { format } from 'date-fns';
import { useTheme } from '@/contexts/ThemeContext';
import { GanttViewProps, GanttItem } from './types';
import { useGanttState } from './hooks';
import { getTotalItemsCount } from './utils';
import {
  updateActivity,
  updateTask,
  updateSession,
  updateProject,
  updateClient
} from '@/lib/api/calendar/calendarApi';
import {
  GanttHeader,
  GanttFilterPanel,
  GanttSidebar,
  GanttTimeline,
  GanttDetailsPanel,
  GanttTooltip,
  HourColumn
} from './components';

export default function GanttView({ events, currentDate, onEditEvent, onRefresh }: GanttViewProps) {
  const { themeColors } = useTheme();
  const hourColumnRef = useRef<HTMLDivElement>(null);

  // sync hour column scroll with timeline scroll
  const handleTimelineScroll = useCallback((scrollTop: number) => {
    if (hourColumnRef.current) {
      hourColumnRef.current.scrollTop = scrollTop;
    }
  }, []);

  // handles drag and drop updates - figures out what type of event and calls the right API
  const handleEventUpdate = useCallback(async (item: GanttItem, newStart: Date, newEnd: Date) => {
    const eventType = item.type;
    const originalData = item.originalEvent.resource?.data;

    if (!originalData || !originalData.id) {
      console.error('No original data found for event');
      return;
    }

    // format: entryDate is YYYY-MM-DD, startTime/endTime is HH:mm
    const entryDate = format(newStart, 'yyyy-MM-dd');
    const startTimeStr = format(newStart, 'HH:mm');
    const endTimeStr = format(newEnd, 'HH:mm');

    try {
      switch (eventType) {
        case 'activity':
          await updateActivity(originalData.id, {
            ...originalData,
            entryDate,
            startTime: startTimeStr,
            endTime: endTimeStr
          });
          break;

        case 'task':
          await updateTask(originalData.id, {
            ...originalData,
            entryDate,
            startTime: startTimeStr,
            endTime: endTimeStr
          });
          break;

        case 'session':
          await updateSession(originalData.id, {
            ...originalData,
            entryDate,
            startTime: startTimeStr,
            endTime: endTimeStr
          });
          break;

        case 'project':
          // backend expects 'name' not 'project', plus some required fields
          await updateProject(originalData.id, {
            name: originalData.project || originalData.name || '',
            startTime: startTimeStr,
            endTime: endTimeStr,
            description: originalData.description || '',
            budgetHours: originalData.budgetHours || 0,
            client: originalData.client || '',
            tasks: originalData.tasks || [],
            hourlyRate: originalData.hourlyRate || 0,
            team: originalData.team || '',
            status: originalData.status || 'active'
          });
          break;

        case 'client':
          await updateClient(originalData.id, {
            ...originalData,
            entryDate,
            startTime: startTimeStr,
            endTime: endTimeStr
          });
          break;

        default:
          console.error('Unknown event type:', eventType);
          return;
      }

      // refresh data after successful update
      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      console.error('Failed to update event:', error);
    }
  }, [onRefresh]);

  // all state management lives in this hook
  const {
    viewMode,
    groupMode,
    zoomLevel,
    showFilters,
    searchQuery,
    visibleTypes,
    collapsedGroups,
    selectedItem,
    tooltip,
    config,
    dateRange,
    days,
    groups,
    setViewMode,
    setGroupMode,
    setSearchQuery,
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
  } = useGanttState({ events, currentDate });

  const totalItems = getTotalItemsCount(groups);

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ backgroundColor: themeColors.background }}>
      {/* top header with nav and controls */}
      <GanttHeader
        themeColors={themeColors}
        dateRange={dateRange}
        viewMode={viewMode}
        zoomLevel={zoomLevel}
        totalItems={totalItems}
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
        onViewModeChange={setViewMode}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onToggleFilters={toggleFilters}
      />

      {/* filter panel - hidden by default */}
      {showFilters && (
        <GanttFilterPanel
          themeColors={themeColors}
          searchQuery={searchQuery}
          groupMode={groupMode}
          visibleTypes={visibleTypes}
          onSearchChange={setSearchQuery}
          onGroupModeChange={setGroupMode}
          onToggleType={toggleType}
        />
      )}

      {/* main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* left sidebar with groups */}
        <GanttSidebar
          themeColors={themeColors}
          config={config}
          groups={groups}
          collapsedGroups={collapsedGroups}
          selectedItem={selectedItem}
          onToggleGroup={toggleGroup}
          onSelectItem={handleBarClick}
        />

        {/* hour column - only show for day and week views */}
        {(viewMode === 'day' || viewMode === 'week') && (
          <HourColumn
            ref={hourColumnRef}
            themeColors={themeColors}
            config={config}
          />
        )}

        {/* center timeline - supports drag and drop */}
        <GanttTimeline
          themeColors={themeColors}
          config={config}
          days={days}
          dateRange={dateRange}
          groups={groups}
          collapsedGroups={collapsedGroups}
          selectedItem={selectedItem}
          viewMode={viewMode}
          onBarClick={handleBarClick}
          onBarHover={handleBarHover}
          onEditEvent={onEditEvent}
          onEventUpdate={handleEventUpdate}
          onVerticalScroll={handleTimelineScroll}
        />

        {/* right details panel - only visible when item selected */}
        {selectedItem && (
          <GanttDetailsPanel
            themeColors={themeColors}
            item={selectedItem}
            onClose={closeDetails}
            onEdit={onEditEvent}
          />
        )}
      </div>

      {/* hover tooltip */}
      {tooltip && (
        <GanttTooltip data={tooltip} themeColors={themeColors} />
      )}
    </div>
  );
}
