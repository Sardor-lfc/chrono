import React, { useMemo } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  ZoomIn,
  ZoomOut,
  Filter
} from 'lucide-react';
import { GanttViewMode, DateRange } from '../types';
import { ZOOM_LEVELS } from '../constants';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface GanttHeaderProps {
  themeColors: { primary: string; secondary: string; background: string };
  dateRange: DateRange;
  viewMode: GanttViewMode;
  zoomLevel: number;
  totalItems: number;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewModeChange: (mode: GanttViewMode) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onToggleFilters: () => void;
}

export function GanttHeader({
  themeColors,
  dateRange,
  viewMode,
  zoomLevel,
  totalItems,
  onPrev,
  onNext,
  onToday,
  onViewModeChange,
  onZoomIn,
  onZoomOut,
  onToggleFilters
}: GanttHeaderProps) {
  const { t } = useTranslation();

  const viewModes = useMemo(() => [
    { id: 'day' as GanttViewMode, label: t.home.gantt.timeRange.oneDay, days: 1 },
    { id: 'week' as GanttViewMode, label: t.home.gantt.timeRange.oneWeek, days: 7 },
    { id: 'month' as GanttViewMode, label: t.home.gantt.timeRange.oneMonth, days: 30 }
  ], [t]);

  const zoomLabels = useMemo(() => [
    t.home.gantt.rowHeight.compact,
    t.home.gantt.rowHeight.normal,
    t.home.gantt.rowHeight.wide,
    t.home.gantt.rowHeight.extraWide
  ], [t]);

  return (
    <div
      className="flex items-center justify-between px-4 py-3 border-b"
      style={{ borderColor: themeColors.secondary + '30' }}
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5" style={{ color: themeColors.primary }} />
          <h2 className="text-lg font-semibold" style={{ color: themeColors.primary }}>
            {t.home.gantt.timeline}
          </h2>
        </div>
        <Badge
          className="text-xs"
          style={{ backgroundColor: themeColors.primary + '15', color: themeColors.primary }}
        >
          {t.home.gantt.itemsCount.replace('{count}', String(totalItems))}
        </Badge>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onPrev}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <div
          className="min-w-[180px] text-center font-medium px-3 py-1.5 rounded-md"
          style={{ backgroundColor: themeColors.secondary + '10', color: themeColors.primary }}
        >
          {format(dateRange.start, 'MMM d')} - {format(dateRange.end, 'MMM d, yyyy')}
        </div>
        <Button variant="outline" size="sm" onClick={onNext}>
          <ChevronRight className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={onToday}>
          {t.home.gantt.today}
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <ViewModeToggle
          themeColors={themeColors}
          viewMode={viewMode}
          onViewModeChange={onViewModeChange}
          viewModes={viewModes}
        />

        <ZoomControls
          themeColors={themeColors}
          zoomLevel={zoomLevel}
          onZoomIn={onZoomIn}
          onZoomOut={onZoomOut}
          zoomLabels={zoomLabels}
        />

        <Button
          variant="outline"
          size="sm"
          onClick={onToggleFilters}
          className="ml-2"
        >
          <Filter className="w-4 h-4 mr-1" />
          {t.home.gantt.filters}
        </Button>
      </div>
    </div>
  );
}

function ViewModeToggle({
  themeColors,
  viewMode,
  onViewModeChange,
  viewModes
}: {
  themeColors: { primary: string; secondary: string };
  viewMode: GanttViewMode;
  onViewModeChange: (mode: GanttViewMode) => void;
  viewModes: { id: GanttViewMode; label: string; days: number }[];
}) {
  return (
    <div
      className="flex items-center rounded-lg p-1"
      style={{ backgroundColor: themeColors.secondary + '15' }}
    >
      {viewModes.map(mode => (
        <button
          key={mode.id}
          onClick={() => onViewModeChange(mode.id)}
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
  );
}

function ZoomControls({
  themeColors,
  zoomLevel,
  onZoomIn,
  onZoomOut,
  zoomLabels
}: {
  themeColors: { secondary: string };
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  zoomLabels: string[];
}) {
  return (
    <div className="flex items-center gap-1 ml-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={onZoomOut}
        disabled={zoomLevel === 0}
        className="h-8 w-8 p-0"
      >
        <ZoomOut className="w-4 h-4" />
      </Button>
      <span className="text-xs w-16 text-center" style={{ color: themeColors.secondary }}>
        {zoomLabels[zoomLevel]}
      </span>
      <Button
        variant="ghost"
        size="sm"
        onClick={onZoomIn}
        disabled={zoomLevel === ZOOM_LEVELS.length - 1}
        className="h-8 w-8 p-0"
      >
        <ZoomIn className="w-4 h-4" />
      </Button>
    </div>
  );
}
