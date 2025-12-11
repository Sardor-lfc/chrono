"use client";

import React from 'react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isSameMonth, startOfMonth, endOfMonth } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CalendarEvent } from "../types";
import { useTheme } from "@/contexts/ThemeContext";

// Day View Component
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

  const getEventColor = (type: string) => {
    return themeColors.accent;
  };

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
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getEventColor(event.resource?.type || 'default') }}
                        />
                        <h3 className="font-medium" style={{ color: themeColors.primary }}>
                          {event.title}
                        </h3>
                        <Badge
                          variant="secondary"
                          className="text-xs"
                          style={{
                            backgroundColor: themeColors.secondary + '20',
                            color: themeColors.secondary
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

                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditEvent(event)}
                        className="h-8 w-8 p-0"
                        title="Edit this event"
                        style={{ color: themeColors.primary }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteEvent(event.id || 0)}
                        className="h-8 w-8 p-0"
                        title="Delete this event"
                        style={{ color: '#EF4444' }}
                      >
                        Delete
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

// Week View Component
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
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(new Date(event.start), date));
  };

  return (
    <div className="flex-1 p-4">
      <div className="grid grid-cols-7 gap-2 h-full">
        {weekDays.map((day, index) => {
          const dayEvents = getEventsForDate(day);
          const isToday = isSameDay(day, new Date());

          return (
            <div key={index} className="flex flex-col">
              <div
                className="p-2 text-center border-b"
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
                  {dayEvents.slice(0, 3).map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className="p-2 rounded text-xs text-white cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: themeColors.accent }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="font-medium truncate">{event.title}</div>
                      <div className="text-xs opacity-90">
                        {format(new Date(event.start), "HH:mm")}
                      </div>
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="text-xs text-center py-1" style={{ color: themeColors.secondary }}>
                      +{dayEvents.length - 3} more
                    </div>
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

// Month View Component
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

            return (
              <div
                key={`${weekIndex}-${dayIndex}`}
                className="min-h-[80px] p-1 border-r border-b"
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
                  {dayEvents.slice(0, 2).map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className="p-1 rounded text-xs text-white cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: themeColors.accent }}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="truncate">{event.title}</div>
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-xs text-center" style={{ color: themeColors.secondary }}>
                      +{dayEvents.length - 2}
                    </div>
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
