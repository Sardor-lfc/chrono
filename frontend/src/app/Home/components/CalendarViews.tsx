"use client";

import React from 'react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isSameMonth, startOfMonth, endOfMonth } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Pencil, Trash2 } from "lucide-react";
import { CalendarEvent } from "../types";
import { useTheme } from "@/contexts/ThemeContext";
import { getEntryTypeColor } from "./constants";

// Day View - shows all events for a single day
export function DayView({
  events,
  currentDate,
  onEditEvent,
  onDeleteEvent
}: {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
  onDeleteEvent: (id: number) => void;
}) {
  const { themeColors } = useTheme();
  const dayEvents = events.filter(event => isSameDay(new Date(event.start), currentDate));

  return (
    <div className="flex-1 p-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold" style={{ color: themeColors.primary }}>
          {format(currentDate, "EEEE, MMMM d, yyyy")}
        </h2>
        <p className="text-sm" style={{ color: themeColors.secondary }}>
          {dayEvents.length} event{dayEvents.length !== 1 ? 's' : ''}
        </p>
      </div>

      <ScrollArea className="h-[calc(100vh-200px)]">
        <div className="space-y-2">
          {dayEvents.length === 0 ? (
            <Card style={{ backgroundColor: themeColors.background, borderColor: themeColors.secondary + '40' }}>
              <CardContent className="p-6 text-center">
                <p style={{ color: themeColors.secondary }}>No events for this day</p>
              </CardContent>
            </Card>
          ) : (
            dayEvents.map((event, index) => (
              <Card
                key={index}
                className="hover:shadow-md transition-shadow"
                style={{ backgroundColor: themeColors.background, borderColor: themeColors.secondary + '40' }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {/* colored dot - shows entry type color */}
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                        />
                        <h3 className="font-medium" style={{ color: themeColors.primary }}>
                          {event.title?.split('\n')[0] || 'Untitled'}
                        </h3>
                        {/* badge showing entry type with matching color */}
                        <Badge
                          variant="secondary"
                          className="text-xs"
                          style={{
                            backgroundColor: getEntryTypeColor(event.resource?.type) + '20',
                            color: getEntryTypeColor(event.resource?.type)
                          }}
                        >
                          {event.resource?.type || 'event'}
                        </Badge>
                      </div>

                      <p className="text-sm mb-2" style={{ color: themeColors.secondary }}>
                        {format(new Date(event.start), "HH:mm")} - {format(new Date(event.end), "HH:mm")}
                      </p>

                      {event.resource?.description && (
                        <p className="text-sm" style={{ color: themeColors.secondary + 'CC' }}>
                          {event.resource.description}
                        </p>
                      )}
                    </div>

                    {/* edit and delete buttons */}
                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEditEvent(event)}
                        className="flex items-center gap-1.5 px-3 py-1.5 h-auto rounded-lg border transition-colors hover:bg-blue-50"
                        style={{
                          borderColor: themeColors.primary + '40',
                          color: themeColors.primary
                        }}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium">Edit</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDeleteEvent(event.id || 0)}
                        className="flex items-center gap-1.5 px-3 py-1.5 h-auto rounded-lg border transition-colors hover:bg-red-50"
                        style={{
                          borderColor: '#EF4444' + '40',
                          color: '#EF4444'
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium">Delete</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

// Week View - shows 7 days with events
export function WeekView({
  events,
  currentDate,
  onEditEvent
}: {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
}) {
  const { themeColors } = useTheme();
  // tracks which day's popup is open (null = none open)
  const [expandedDay, setExpandedDay] = React.useState<string | null>(null);

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(new Date(event.start), date));
  };

  // close popup when clicking outside
  const handleClosePopup = () => setExpandedDay(null);

  return (
    <div className="flex-1 p-4">
      <div className="grid grid-cols-7 gap-2 h-full">
        {weekDays.map((day, index) => {
          const dayEvents = getEventsForDate(day);
          const isToday = isSameDay(day, new Date());
          const dayKey = format(day, 'yyyy-MM-dd');
          const isExpanded = expandedDay === dayKey;

          return (
            <div key={index} className="flex flex-col relative">
              <div
                className="p-2 text-center border-b rounded-t-lg"
                style={{
                  backgroundColor: isToday ? themeColors.primary + '20' : 'transparent',
                  borderColor: isToday ? themeColors.primary + '40' : themeColors.secondary + '40'
                }}
              >
                <div className="text-sm font-medium" style={{ color: themeColors.primary }}>
                  {format(day, "EEE")}
                </div>
                <div
                  className="text-lg font-bold"
                  style={{ color: isToday ? themeColors.primary : themeColors.secondary }}
                >
                  {format(day, "d")}
                </div>
              </div>

              <ScrollArea className="flex-1 p-2">
                <div className="space-y-1">
                  {/* show first 3 events normally */}
                  {dayEvents.slice(0, 3).map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className="p-2 rounded-lg text-xs text-white cursor-pointer hover:opacity-80 transition-all hover:scale-[1.02]"
                      style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="font-medium truncate">{event.title?.split('\n')[0]}</div>
                      <div className="text-xs opacity-90">
                        {format(new Date(event.start), "HH:mm")}
                      </div>
                    </div>
                  ))}

                  {/* show remaining events when expanded */}
                  {isExpanded && dayEvents.slice(3).map((event, eventIndex) => (
                    <div
                      key={`extra-${eventIndex}`}
                      className="p-2 rounded-lg text-xs text-white cursor-pointer hover:opacity-80 transition-all hover:scale-[1.02]"
                      style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="font-medium truncate">{event.title?.split('\n')[0]}</div>
                      <div className="text-xs opacity-90">
                        {format(new Date(event.start), "HH:mm")}
                      </div>
                    </div>
                  ))}

                  {/* button to show/hide extra events */}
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

// Month View - shows full month grid
export function MonthView({
  events,
  currentDate,
  onEditEvent
}: {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
}) {
  const { themeColors } = useTheme();
  // tracks which day's events are expanded (null = none)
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

  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(new Date(event.start), date));
  };

  return (
    <div className="flex-1 p-4">
      <div className="grid grid-cols-7 gap-1 h-full">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <div
            key={day}
            className="p-2 text-center text-sm font-medium border-b"
            style={{
              color: themeColors.secondary,
              borderColor: themeColors.secondary + '40'
            }}
          >
            {day}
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
                className="min-h-[80px] p-1 border-r border-b rounded-sm"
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
                  className="text-sm font-medium p-1"
                  style={{
                    color: isToday
                      ? themeColors.primary
                      : isCurrentMonth
                        ? themeColors.primary
                        : themeColors.secondary + '80'
                  }}
                >
                  {format(day, "d")}
                </div>

                <div className="space-y-1">
                  {/* show first 2 events normally */}
                  {dayEvents.slice(0, 2).map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className="p-1 rounded text-xs text-white cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="truncate">{event.title?.split('\n')[0]}</div>
                    </div>
                  ))}

                  {/* show remaining events when expanded */}
                  {isExpanded && dayEvents.slice(2).map((event, eventIndex) => (
                    <div
                      key={`extra-${eventIndex}`}
                      className="p-1 rounded text-xs text-white cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="truncate">{event.title?.split('\n')[0]}</div>
                    </div>
                  ))}

                  {/* button to show/hide extra events */}
                  {dayEvents.length > 2 && (
                    <button
                      className="w-full text-xs text-center font-medium rounded hover:bg-gray-100 transition-colors cursor-pointer py-0.5"
                      style={{ color: themeColors.primary }}
                      onClick={() => setExpandedDay(isExpanded ? null : dayKey)}
                    >
                      {isExpanded ? 'Less' : `+${dayEvents.length - 2} more`}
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
