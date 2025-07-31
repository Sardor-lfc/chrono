"use client";

import React, { useState } from 'react';
import { format, addMonths, subMonths } from "date-fns";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar, ChevronDown, Plus } from "lucide-react";

interface CalendarHeaderProps {
  date: Date;
  selectedView: 'day' | 'week' | 'month';
  onNavigate: (action: 'PREV' | 'NEXT' | 'TODAY') => void;
  onViewChange: (view: 'day' | 'week' | 'month') => void;
  onDateChange?: (date: Date) => void;
  onQuickAdd?: () => void;
}

const views = [
  { id: 'day', label: 'Day' },
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' }
];

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const years = Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - 5 + i);

export default function CalendarHeader({ 
  date, 
  selectedView, 
  onNavigate, 
  onViewChange,
  onDateChange,
  onQuickAdd
}: CalendarHeaderProps) {
  const [showMonthPopup, setShowMonthPopup] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(date.getMonth());
  const [selectedYear, setSelectedYear] = useState(date.getFullYear());

  const handleMonthYearSelect = (month: number, year: number) => {
    const newDate = new Date(year, month, 1);
    if (onDateChange) {
      onDateChange(newDate);
    }
    setShowMonthPopup(false);
  };

  const handleViewChange = (view: 'day' | 'week' | 'month') => {
    onViewChange(view);
    if (view === 'month') {
      setShowMonthPopup(true);
    } else {
      setShowMonthPopup(false);
    }
  };

  // Close popup when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setShowMonthPopup(false);
    };

    if (showMonthPopup) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showMonthPopup]);

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between w-full">
        {/* Navigation Controls */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onNavigate('PREV')}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onNavigate('NEXT')}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onNavigate('TODAY')}
            className="text-sm"
          >
            Today
          </Button>
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">
              {format(date, "MMMM yyyy")}
            </h1>
          </div>
        </div>

        {/* View Controls and Quick Add */}
        <div className="flex items-center gap-3">
          {/* Quick Add Button */}
          {onQuickAdd && (
            <Button
              size="sm"
              onClick={onQuickAdd}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Quick Add
            </Button>
          )}
          
          {/* View Controls */}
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
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Month/Year Selection Popup */}
      {showMonthPopup && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 mt-2 mx-6">
          <div className="p-4">
            <div className="flex gap-4">
              {/* Month Selection */}
              <div className="flex-1">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Month</h3>
                <div className="grid grid-cols-3 gap-1">
                  {months.map((month, index) => (
                    <button
                      key={month}
                      onClick={() => setSelectedMonth(index)}
                      className={`
                        px-3 py-2 text-sm rounded-md transition-colors
                        ${selectedMonth === index 
                          ? 'bg-blue-500 text-white' 
                          : 'text-gray-700 hover:bg-gray-100'
                        }
                      `}
                    >
                      {month}
                    </button>
                  ))}
                </div>
              </div>

              {/* Year Selection */}
              <div className="flex-1">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Year</h3>
                <div className="grid grid-cols-3 gap-1 max-h-32 overflow-y-auto">
                  {years.map((year) => (
                    <button
                      key={year}
                      onClick={() => setSelectedYear(year)}
                      className={`
                        px-3 py-2 text-sm rounded-md transition-colors
                        ${selectedYear === year 
                          ? 'bg-blue-500 text-white' 
                          : 'text-gray-700 hover:bg-gray-100'
                        }
                      `}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMonthPopup(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={() => handleMonthYearSelect(selectedMonth, selectedYear)}
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 