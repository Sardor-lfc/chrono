"use client";

import React from 'react';
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, FileDown, CalendarClock } from "lucide-react";
import { CalendarView, NavigationAction } from '../types';
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

interface CalendarHeaderProps {
  date: Date;
  selectedView: CalendarView;
  onNavigate: (action: NavigationAction) => void;
  onViewChange: (view: CalendarView) => void;
  onExportPDF?: () => void;
  onPlanMyDay?: () => void;
}

export default function CalendarHeader({
  date,
  selectedView,
  onNavigate,
  onViewChange,
  onExportPDF,
  onPlanMyDay
}: CalendarHeaderProps) {
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  const calendarViews: Array<{ id: CalendarView; label: string }> = [
    { id: 'day', label: t.home.calendar.views.day },
    { id: 'week', label: t.home.calendar.views.week },
    { id: 'month', label: t.home.calendar.views.month },
    { id: 'gantt', label: t.home.calendar.views.gantt }
  ];

  return (
    <div
      className="border-b px-3 sm:px-6 py-3 sm:py-4"
      style={{
        backgroundColor: themeColors.background,
        borderColor: themeColors.secondary + '40'
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">

        <div className="flex items-center justify-between sm:justify-start gap-3 sm:gap-6">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onNavigate('PREV')}
              title={t.home.calendar.prevPeriod}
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
              title={t.home.calendar.nextPeriod}
              style={{
                borderColor: themeColors.secondary + '60',
                color: themeColors.primary
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('TODAY')}
            className="text-sm"
            title={t.home.calendar.jumpToToday}
            style={{
              borderColor: themeColors.secondary + '60',
              color: themeColors.primary
            }}
          >
            {t.home.calendar.today}
          </Button>

          <h1
            className="text-base sm:text-xl font-semibold truncate"
            style={{ color: themeColors.primary }}
          >
            {format(date, "MMMM yyyy")}
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto">
          {onPlanMyDay && (
            <Button
              variant="outline"
              size="sm"
              onClick={onPlanMyDay}
              className="flex items-center gap-2 flex-shrink-0"
              title="Plan My Day with AI"
              style={{
                borderColor: themeColors.accent + '60',
                color: themeColors.accent
              }}
            >
              <CalendarClock className="h-4 w-4" />
              <span className="hidden sm:inline">Plan My Day</span>
            </Button>
          )}

          {onExportPDF && (
            <Button
              variant="outline"
              size="sm"
              onClick={onExportPDF}
              className="flex items-center gap-2 flex-shrink-0"
              title={t.home.calendar.exportCalendar}
              style={{
                borderColor: themeColors.secondary + '60',
                color: themeColors.primary
              }}
            >
              <FileDown className="h-4 w-4" />
              <span className="hidden sm:inline">{t.home.calendar.exportPdf}</span>
            </Button>
          )}

          <div
            className="flex items-center gap-1 rounded-lg p-1 flex-shrink-0"
            style={{ backgroundColor: themeColors.secondary + '20' }}
          >
            {calendarViews.map((view) => (
              <button
                key={view.id}
                onClick={() => onViewChange(view.id)}
                className="px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all duration-200"
                style={{
                  backgroundColor: selectedView === view.id ? themeColors.primary : 'transparent',
                  color: selectedView === view.id ? '#FFFFFF' : themeColors.secondary,
                  boxShadow: selectedView === view.id ? '0 1px 3px rgba(0,0,0,0.12)' : 'none'
                }}
                title={t.home.calendar.switchToView.replace('{view}', view.label)}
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
