"use client";

import React from 'react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isSameMonth, startOfMonth, endOfMonth } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CalendarEvent } from "@/types/calendar-types";

/**
 * Calendar View Components
 * 
 * This file contains separate components for each calendar view:
 * - DayView: Shows all events for a single day
 * - WeekView: Shows events for each day of the week
 * - MonthView: Shows events in a monthly grid layout
 * 
 * Each component receives:
 * - events: Array of calendar events to display
 * - currentDate: The date to display
 * - onEditEvent: Function called when user clicks edit
 * - onDeleteEvent: Function called when user clicks delete
 */

/**
 * Day View Component
 * 
 * Displays all events for a single day in a list format.
 * Shows event details including time, title, and type.
 * Provides edit and delete buttons for each event.
 */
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
  // Filter events for the current date
  const dayEvents = events.filter(event => isSameDay(new Date(event.start), currentDate));
  
  // Get color for event type
  const getEventColor = (type: string) => {
    switch (type) {
      case 'activity': return 'bg-blue-500';
      case 'client': return 'bg-green-500';
      case 'project': return 'bg-purple-500';
      case 'task': return 'bg-orange-500';
      case 'session': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="flex-1 p-4">
      {/* Day Header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          {format(currentDate, "EEEE, MMMM d, yyyy")}
        </h2>
        <p className="text-sm text-gray-500">
          {dayEvents.length} event{dayEvents.length !== 1 ? 's' : ''}
        </p>
      </div>
      
      {/* Events List */}
      <ScrollArea className="h-[calc(100vh-200px)]">
        <div className="space-y-2">
          {dayEvents.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">No events for this day</p>
              </CardContent>
            </Card>
          ) : (
            dayEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* Event Header */}
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-3 h-3 rounded-full ${getEventColor(event.resource?.type || 'default')}`} />
                        <h3 className="font-medium text-gray-900">{event.title}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {event.resource?.type || 'event'}
                        </Badge>
                      </div>
                      
                      {/* Event Time */}
                      <p className="text-sm text-gray-600 mb-2">
                        {format(new Date(event.start), "HH:mm")} - {format(new Date(event.end), "HH:mm")}
                      </p>
                      
                      {/* Event Description */}
                      {event.resource?.description && (
                        <p className="text-sm text-gray-500">{event.resource.description}</p>
                      )}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditEvent(event)}
                        className="h-8 w-8 p-0"
                        title="Edit this event"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteEvent(event.id || 0)}
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                        title="Delete this event"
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

/**
 * Week View Component
 * 
 * Displays events for each day of the week in a grid layout.
 * Shows up to 3 events per day with a "more" indicator if there are additional events.
 */
export function WeekView({ 
  events, 
  currentDate, 
  onEditEvent 
}: {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
}) {
  // Calculate week start and end dates
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  // Get color for event type
  const getEventColor = (type: string) => {
    switch (type) {
      case 'activity': return 'bg-blue-500';
      case 'client': return 'bg-green-500';
      case 'project': return 'bg-purple-500';
      case 'task': return 'bg-orange-500';
      case 'session': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // Get events for a specific date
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
              {/* Day Header */}
              <div className={`p-2 text-center border-b ${isToday ? 'bg-blue-50 border-blue-200' : 'border-gray-200'}`}>
                <div className="text-sm font-medium text-gray-900">
                  {format(day, "EEE")}
                </div>
                <div className={`text-lg font-bold ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
                  {format(day, "d")}
                </div>
              </div>
              
              {/* Day Events */}
              <ScrollArea className="flex-1 p-2">
                <div className="space-y-1">
                  {dayEvents.slice(0, 3).map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className={`p-2 rounded text-xs text-white cursor-pointer hover:opacity-80 transition-opacity ${getEventColor(event.resource?.type || 'default')}`}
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
                    <div className="text-xs text-gray-500 text-center py-1">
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

/**
 * Month View Component
 * 
 * Displays events in a monthly grid layout.
 * Shows up to 2 events per day with a count indicator if there are additional events.
 */
export function MonthView({ 
  events, 
  currentDate, 
  onEditEvent 
}: {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
}) {
  // Calculate month start and end dates
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const monthDays = eachDayOfInterval({ start: startDate, end: endDate });

  // Group days into weeks
  const weeks = [];
  for (let i = 0; i < monthDays.length; i += 7) {
    weeks.push(monthDays.slice(i, i + 7));
  }

  // Get color for event type
  const getEventColor = (type: string) => {
    switch (type) {
      case 'activity': return 'bg-blue-500';
      case 'client': return 'bg-green-500';
      case 'project': return 'bg-purple-500';
      case 'task': return 'bg-orange-500';
      case 'session': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // Get events for a specific date
  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(new Date(event.start), date));
  };

  return (
    <div className="flex-1 p-4">
      <div className="grid grid-cols-7 gap-1 h-full">
        {/* Day Headers */}
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <div key={day} className="p-2 text-center text-sm font-medium text-gray-500 border-b">
            {day}
          </div>
        ))}
        
        {/* Calendar Days */}
        {weeks.map((week, weekIndex) => (
          week.map((day, dayIndex) => {
            const dayEvents = getEventsForDate(day);
            const isToday = isSameDay(day, new Date());
            const isCurrentMonth = isSameMonth(day, currentDate);
            
            return (
              <div
                key={`${weekIndex}-${dayIndex}`}
                className={`min-h-[80px] p-1 border-r border-b ${
                  isToday ? 'bg-blue-50' : ''
                } ${!isCurrentMonth ? 'bg-gray-50' : ''}`}
              >
                {/* Day Number */}
                <div className={`text-sm font-medium p-1 ${
                  isToday ? 'text-blue-600' : isCurrentMonth ? 'text-gray-900' : 'text-gray-400'
                }`}>
                  {format(day, "d")}
                </div>
                
                {/* Day Events */}
                <div className="space-y-1">
                  {dayEvents.slice(0, 2).map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className={`p-1 rounded text-xs text-white cursor-pointer hover:opacity-80 transition-opacity ${getEventColor(event.resource?.type || 'default')}`}
                      onClick={() => onEditEvent(event)}
                      title={event.title}
                    >
                      <div className="truncate">{event.title}</div>
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-xs text-gray-500 text-center">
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