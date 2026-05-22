"use client";

import React from 'react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CalendarEvent } from "../../types";
import { useTheme } from "@/contexts/ThemeContext";
import { getEntryTypeColor } from "../constants";

interface WeekViewProps {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
}

// seven day columns, each showing the first few events with a "show more" toggle
export function WeekView({ events, currentDate, onEditEvent }: WeekViewProps) {
  const { themeColors } = useTheme();
  const [expandedDay, setExpandedDay] = React.useState<string | null>(null);

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const getEventsForDate = (date: Date) =>
    events.filter(event => isSameDay(new Date(event.start), date));

  return (
    <div className="flex-1 p-2 sm:p-4 overflow-x-auto">
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 h-full min-w-0">
        {weekDays.map((day, index) => {
          const dayEvents = getEventsForDate(day);
          const isToday = isSameDay(day, new Date());
          const dayKey = format(day, 'yyyy-MM-dd');
          const isExpanded = expandedDay === dayKey;

          return (
            <div key={index} className="flex flex-col relative min-h-[120px] sm:min-h-0">
              <div
                className="p-1.5 sm:p-2 text-center border-b rounded-t-lg"
                style={{
                  backgroundColor: isToday ? themeColors.primary + '20' : 'transparent',
                  borderColor: isToday ? themeColors.primary + '40' : themeColors.secondary + '40'
                }}
              >
                <div className="text-xs sm:text-sm font-medium" style={{ color: themeColors.primary }}>
                  {format(day, "EEE")}
                </div>
                <div
                  className="text-base sm:text-lg font-bold"
                  style={{ color: isToday ? themeColors.primary : themeColors.secondary }}
                >
                  {format(day, "d")}
                </div>
              </div>

              <ScrollArea className="flex-1 p-1 sm:p-2">
                <div className="space-y-1">
                  {dayEvents.slice(0, 3).map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className="p-1.5 sm:p-2 rounded-lg text-xs text-white cursor-pointer hover:opacity-80 transition-all"
                      style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="font-medium truncate text-[11px] sm:text-xs">{event.title?.split('\n')[0]}</div>
                      <div className="text-[10px] sm:text-xs opacity-90">
                        {format(new Date(event.start), "HH:mm")}
                      </div>
                    </div>
                  ))}

                  {isExpanded && dayEvents.slice(3).map((event, eventIndex) => (
                    <div
                      key={`extra-${eventIndex}`}
                      className="p-1.5 sm:p-2 rounded-lg text-xs text-white cursor-pointer hover:opacity-80 transition-all"
                      style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="font-medium truncate text-[11px] sm:text-xs">{event.title?.split('\n')[0]}</div>
                      <div className="text-[10px] sm:text-xs opacity-90">
                        {format(new Date(event.start), "HH:mm")}
                      </div>
                    </div>
                  ))}

                  {dayEvents.length > 3 && (
                    <button
                      className="w-full text-xs text-center py-1 font-medium rounded hover:bg-gray-100 transition-colors cursor-pointer"
                      style={{ color: themeColors.primary }}
                      onClick={() => setExpandedDay(isExpanded ? null : dayKey)}
                    >
                      {isExpanded ? 'Show less' : `+${dayEvents.length - 3} more`}
                    </button>
                  )}
                </div>
              </ScrollArea>
            </div>
          );
        })}
      </div>
    </div>
  );
}
