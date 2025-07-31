"use client";

import React from 'react';
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { View, Views } from "react-big-calendar";

interface CalendarHeaderProps {
  date: Date;
  selectedView: View;
  useCreatedAtDate: boolean;
  onNavigate: (action: 'PREV' | 'NEXT' | 'TODAY') => void;
  onViewChange: (view: View) => void;
  onToggleDisplayMode: () => void;
}

const views = [
  { id: Views.DAY, label: 'Day' },
  { id: Views.WEEK, label: 'Week' },
  { id: Views.MONTH, label: 'Month' },
  { id: Views.MONTH, label: 'Year' },
  { id: Views.AGENDA, label: 'Custom' }
];

export default function CalendarHeader({ 
  date, 
  selectedView, 
  useCreatedAtDate,
  onNavigate, 
  onViewChange,
  onToggleDisplayMode
}: CalendarHeaderProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 px-4 py-3">
      <div className="flex items-center justify-between w-full">
        {/* Navigation Controls */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1">
            <Button 
              variant="ghost" 
              size="sm"
              className="h-8 w-8 p-0 hover:bg-slate-100 rounded-full"
              onClick={() => onNavigate('PREV')}
            >
              <ChevronLeft className="h-4 w-4 text-slate-600" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="h-8 w-8 p-0 hover:bg-slate-100 rounded-full"
              onClick={() => onNavigate('NEXT')}
            >
              <ChevronRight className="h-4 w-4 text-slate-600" />
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-light text-slate-800 tracking-tight">
              {format(date, "EEEE, MMMM d, yyyy")}
            </h1>
          </div>
        </div>

        {/* Display Mode Toggle */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleDisplayMode}
            className={`text-sm font-medium transition-all duration-300 ${
              useCreatedAtDate 
                ? 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100' 
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {useCreatedAtDate ? '📅 Saved Date' : '⏰ Scheduled Time'}
          </Button>
        </div>

        {/* View Controls */}
        <div className="flex items-center gap-1 bg-slate-100/80 rounded-full p-1">
          {views.map((v) => (
            <button
              key={v.id}
              onClick={() => onViewChange(v.id)}
              className={`
                px-4 py-2 text-sm font-medium rounded-full transition-all duration-300
                ${selectedView === v.id 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }
              `}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
} 