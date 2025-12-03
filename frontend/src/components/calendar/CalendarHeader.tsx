"use client";

import React from 'react';
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, FileDown } from "lucide-react";
import { CalendarView, NavigationAction } from './types';
import { useTheme } from "@/contexts/ThemeContext";

interface CalendarHeaderProps {
  date: Date;                                      // Current date being displayed
  selectedView: CalendarView;                      // Which view is active (day/week/month)
  onNavigate: (action: NavigationAction) => void;  // Handle prev/next/today clicks
  onViewChange: (view: CalendarView) => void;      // Handle view change clicks
  onExportPDF?: () => void;                        // Handle PDF export click (optional)
}

/**
 * Available Calendar Views
 * These are the options shown in the view switcher
 */
const CALENDAR_VIEWS: Array<{ id: CalendarView; label: string }> = [
  { id: 'day', label: 'Day' },
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' }
];

export default function CalendarHeader({
  date,
  selectedView,
  onNavigate,
  onViewChange,
  onExportPDF
}: CalendarHeaderProps) {
  const { themeColors } = useTheme();

  return (
    <div
      className="border-b px-6 py-4"
      style={{
        backgroundColor: themeColors.background,
        borderColor: themeColors.secondary + '40'
      }}
    >
      <div className="flex items-center justify-between w-full">

        {/* ===== LEFT SIDE: Navigation Controls ===== */}
        <div className="flex items-center gap-6">

          {/* Previous/Next Arrow Buttons */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onNavigate('PREV')}
              title="Go to previous period"
              style={{
                borderColor: themeColors.secondary + '60',
                color: themeColors.primary
              }}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onNavigate('NEXT')}
              title="Go to next period"
              style={{
                borderColor: themeColors.secondary + '60',
                color: themeColors.primary
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Today Button - jumps back to current date */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('TODAY')}
            className="text-sm"
            title="Jump to today's date"
            style={{
              borderColor: themeColors.secondary + '60',
              color: themeColors.primary
            }}
          >
            Today
          </Button>

          {/* Current Date Display - shows month and year */}
          <div className="flex items-center gap-4">
            <h1
              className="text-xl font-semibold"
              style={{ color: themeColors.primary }}
            >
              {format(date, "MMMM yyyy")}
            </h1>
          </div>
        </div>

        {/* ===== RIGHT SIDE: View Controls ===== */}
        <div className="flex items-center gap-3">

          {/* PDF Export Button - only shows if onExportPDF is provided */}
          {onExportPDF && (
            <Button
              variant="outline"
              size="sm"
              onClick={onExportPDF}
              className="flex items-center gap-2"
              title="Export calendar to PDF"
              style={{
                borderColor: themeColors.secondary + '60',
                color: themeColors.primary
              }}
            >
              <FileDown className="h-4 w-4" />
              Export PDF
            </Button>
          )}

          {/* View Switcher - toggles between Day/Week/Month */}
          <div
            className="flex items-center gap-1 rounded-lg p-1"
            style={{ backgroundColor: themeColors.secondary + '20' }}
          >
            {CALENDAR_VIEWS.map((view) => (
              <button
                key={view.id}
                onClick={() => onViewChange(view.id)}
                className="px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200"
                style={{
                  backgroundColor: selectedView === view.id ? themeColors.primary : 'transparent',
                  color: selectedView === view.id ? '#FFFFFF' : themeColors.secondary,
                  boxShadow: selectedView === view.id ? '0 1px 3px rgba(0,0,0,0.12)' : 'none'
                }}
                title={`Switch to ${view.label} view`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 