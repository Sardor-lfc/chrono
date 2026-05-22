"use client";

import React from 'react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isSameMonth, startOfMonth, endOfMonth } from "date-fns";
import { CalendarEvent } from "../../types";
import { useTheme } from "@/contexts/ThemeContext";
import { getEntryTypeColor } from "../constants";

interface MonthViewProps {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// full month grid, Monday-first, with overflow events behind a "+N" toggle
export function MonthView({ events, currentDate, onEditEvent }: MonthViewProps) {
  const { themeColors } = useTheme();
  const [expandedDay, setExpandedDay] = React.useState<string | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const monthDays = eachDayOfInterval({ start: startDate, end: endDate });

  const weeks = [];
  for (let i = 0; i < monthDays.length; i += 7) {
    weeks.push(monthDays.slice(i, i + 7));
  }

  const getEventsForDate = (date: Date) =>
    events.filter(event => isSameDay(new Date(event.start), date));

  return (
    <div className="flex-1 p-2 sm:p-4 overflow-x-auto">
      <div className="grid grid-cols-7 gap-0 sm:gap-1 h-full" style={{ minWidth: '420px' }}>
        {WEEKDAYS.map(day => (
          <div
            key={day}
            className="p-1 sm:p-2 text-center text-[10px] sm:text-sm font-medium border-b"
            style={{ color: themeColors.secondary, borderColor: themeColors.secondary + '40' }}
          >
            <span className="sm:hidden">{day.charAt(0)}</span>
            <span className="hidden sm:inline">{day}</span>
          </div>
        ))}

        {weeks.map((week, weekIndex) => (
          week.map((day, dayIndex) => {
            const dayEvents = getEventsForDate(day);
            const isToday = isSameDay(day, new Date());
            const isCurrentMonth = isSameMonth(day, currentDate);
            const dayKey = format(day, 'yyyy-MM-dd');
            const isExpanded = expandedDay === dayKey;

            return (
              <div
                key={`${weekIndex}-${dayIndex}`}
                className="min-h-[60px] sm:min-h-[80px] p-0.5 sm:p-1 border-r border-b rounded-sm"
                style={{
                  backgroundColor: isToday
                    ? themeColors.primary + '20'
                    : !isCurrentMonth
                      ? themeColors.secondary + '10'
                      : 'transparent',
                  borderColor: themeColors.secondary + '30'
                }}
              >
                <div
                  className="text-xs sm:text-sm font-medium p-0.5 sm:p-1"
                  style={{
                    color: isToday || isCurrentMonth ? themeColors.primary : themeColors.secondary + '80'
                  }}
                >
                  {format(day, "d")}
                </div>

                <div className="space-y-0.5 sm:space-y-1">
                  {dayEvents.slice(0, 2).map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className="p-0.5 sm:p-1 rounded text-[10px] sm:text-xs text-white cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="truncate">{event.title?.split('\n')[0]}</div>
                    </div>
                  ))}

                  {isExpanded && dayEvents.slice(2).map((event, eventIndex) => (
                    <div
                      key={`extra-${eventIndex}`}
                      className="p-0.5 sm:p-1 rounded text-[10px] sm:text-xs text-white cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="truncate">{event.title?.split('\n')[0]}</div>
                    </div>
                  ))}

                  {dayEvents.length > 2 && (
                    <button
                      className="w-full text-[10px] sm:text-xs text-center font-medium rounded hover:bg-gray-100 transition-colors cursor-pointer py-0.5"
                      style={{ color: themeColors.primary }}
                      onClick={() => setExpandedDay(isExpanded ? null : dayKey)}
                    >
                      {isExpanded ? 'Less' : `+${dayEvents.length - 2}`}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        ))}
      </div>
    </div>
  );
}
