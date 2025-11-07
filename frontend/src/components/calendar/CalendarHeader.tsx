"use client";

import React, { useState } from 'react';
import { format, addMonths, subMonths } from "date-fns";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar, ChevronDown, Plus, FileDown } from "lucide-react";


interface CalendarHeaderProps {
  date: Date;
  selectedView: 'day' | 'week' | 'month';
  onNavigate: (action: 'PREV' | 'NEXT' | 'TODAY') => void;
  onViewChange: (view: 'day' | 'week' | 'month') => void;
  onExportPDF?: () => void;
}

// Available calendar views
const views = [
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
  
  /**
   * Handles when user clicks on a view button (Day/Week/Month)
   * @param view - The view the user wants to switch to
   */
  const handleViewChange = (view: 'day' | 'week' | 'month') => {
    onViewChange(view);
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between w-full">
        
        {/* Left Side: Navigation Controls */}
        <div className="flex items-center gap-6">
          
          {/* Previous/Next Buttons */}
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
          
          {/* Today Button */}
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onNavigate('TODAY')}
            className="text-sm"
            title="Jump to today's date"
          >
            Today
          </Button>
          
          {/* Current Date Display */}
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">
              {format(date, "MMMM yyyy")}
            </h1>
          </div>
        </div>

        {/* Right Side: View Controls */}
        <div className="flex items-center gap-3">

          {/* PDF Export Button */}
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

          {/* View Switcher (Day/Week/Month) */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            {views.map((v) => (
              <button
                key={v.id}
                onClick={() => handleViewChange(v.id as 'day' | 'week' | 'month')}
                className={`
                  px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200
                  ${selectedView === v.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                  }
                `}
                title={`Switch to ${v.label} view`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 