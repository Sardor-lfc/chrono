"use client";

// gantt chart main component
// shows calendar events as a timeline with groups, filters, and details panel
// supports drag and drop to reschedule events

import React, { useRef, useCallback, useState } from 'react';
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
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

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
            status: originalData.status || 'in-progress',
            lastActivity: originalData.lastActivity || '',
            timeSpent: originalData.timeSpent || 0,
            budgetUsed: originalData.budgetUsed || 0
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
        onToggleSidebar={() => setShowMobileSidebar(prev => !prev)}
      />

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

      <div className="flex flex-1 overflow-hidden relative">
        {/* sidebar - hidden on mobile unless toggled */}
        <div className={`${showMobileSidebar ? 'absolute inset-y-0 left-0 z-30' : 'hidden'} md:relative md:block`}>
          <GanttSidebar
            themeColors={themeColors}
            config={config}
            groups={groups}
            collapsedGroups={collapsedGroups}
            selectedItem={selectedItem}
            onToggleGroup={toggleGroup}
            onSelectItem={(item) => {
              handleBarClick(item);
              setShowMobileSidebar(false);
            }}
          />
        </div>

        {/* backdrop when mobile sidebar is open */}
        {showMobileSidebar && (
          <div
            className="absolute inset-0 bg-black/20 z-20 md:hidden"
            onClick={() => setShowMobileSidebar(false)}
          />
        )}

        {/* hour column - hidden on small screens */}
        {(viewMode === 'day' || viewMode === 'week') && (
          <div className="hidden sm:block">
            <HourColumn
              ref={hourColumnRef}
              themeColors={themeColors}
              config={config}
            />
          </div>
        )}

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

        {/* details panel - overlay on mobile, inline on desktop */}
        {selectedItem && (
          <div className="absolute inset-y-0 right-0 z-30 md:relative">
            <GanttDetailsPanel
              themeColors={themeColors}
              item={selectedItem}
              onClose={closeDetails}
              onEdit={onEditEvent}
            />
          </div>
        )}
      </div>

      {tooltip && (
        <GanttTooltip data={tooltip} themeColors={themeColors} />
      )}
    </div>
  );
}
