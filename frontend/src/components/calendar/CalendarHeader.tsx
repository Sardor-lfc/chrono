"use client";

import React from 'react';
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, FileDown } from "lucide-react";
import { CalendarView, NavigationAction } from './types';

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

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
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
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onNavigate('NEXT')}
              title="Go to next period"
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
          >
            Today
          </Button>

          {/* Current Date Display - shows month and year */}
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">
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
            >
              <FileDown className="h-4 w-4" />
              Export PDF
            </Button>
          )}

          {/* View Switcher - toggles between Day/Week/Month */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            {CALENDAR_VIEWS.map((view) => (
              <button
                key={view.id}
                onClick={() => onViewChange(view.id)}
                className={`
                  px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200
                  ${selectedView === view.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                  }
                `}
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