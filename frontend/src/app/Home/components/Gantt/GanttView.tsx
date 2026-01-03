"use client";

// gantt chart main component
// shows calendar events as a timeline with groups, filters, and details panel
// refactored into smaller components for better maintainability

import React, { useRef, useCallback } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { GanttViewProps } from './types';
import { useGanttState } from './hooks';
import { getTotalItemsCount } from './utils';
import {
  GanttHeader,
  GanttFilterPanel,
  GanttSidebar,
  GanttTimeline,
  GanttDetailsPanel,
  GanttTooltip,
  HourColumn
} from './components';

export default function GanttView({ events, currentDate, onEditEvent }: GanttViewProps) {
  const { themeColors } = useTheme();
  const hourColumnRef = useRef<HTMLDivElement>(null);

  // sync hour column scroll with timeline scroll
  const handleTimelineScroll = useCallback((scrollTop: number) => {
    if (hourColumnRef.current) {
      hourColumnRef.current.scrollTop = scrollTop;
    }
  }, []);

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

        {/* center timeline */}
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
