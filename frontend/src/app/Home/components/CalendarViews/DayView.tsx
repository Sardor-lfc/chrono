"use client";

import { format, isSameDay } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Pencil, Trash2 } from "lucide-react";
import { CalendarEvent } from "../../types";
import { useTheme } from "@/contexts/ThemeContext";
import { getEntryTypeColor } from "../constants";

interface DayViewProps {
  events: CalendarEvent[];
  currentDate: Date;
  onEditEvent: (event: CalendarEvent) => void;
  onDeleteEvent: (id: number) => void;
}

// all events for a single day, as a vertical list
export function DayView({ events, currentDate, onEditEvent, onDeleteEvent }: DayViewProps) {
  const { themeColors } = useTheme();
  const dayEvents = events.filter(event => isSameDay(new Date(event.start), currentDate));

  return (
    <div className="flex-1 p-2 sm:p-4">
      <div className="mb-3 sm:mb-4">
        <h2 className="text-base sm:text-lg font-semibold" style={{ color: themeColors.primary }}>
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
              <CardContent className="p-4 sm:p-6 text-center">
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
                <CardContent className="p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-0">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 sm:mb-2 flex-wrap">
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: getEntryTypeColor(event.resource?.type) }}
                        />
                        <h3 className="font-medium text-sm sm:text-base truncate" style={{ color: themeColors.primary }}>
                          {event.title?.split('\n')[0] || 'Untitled'}
                        </h3>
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

                      <p className="text-sm mb-1.5 sm:mb-2" style={{ color: themeColors.secondary }}>
                        {format(new Date(event.start), "HH:mm")} - {format(new Date(event.end), "HH:mm")}
                      </p>

                      {event.resource?.description && (
                        <p className="text-sm line-clamp-2" style={{ color: themeColors.secondary + 'CC' }}>
                          {event.resource.description}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-2 sm:ml-4 self-end sm:self-start">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEditEvent(event)}
                        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 h-auto rounded-lg border transition-colors hover:bg-blue-50"
                        style={{ borderColor: themeColors.primary + '40', color: themeColors.primary }}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium hidden sm:inline">{event.resource?.type === 'calendar' ? 'Log it' : 'Edit'}</span>
                      </Button>
                      {event.resource?.type !== 'calendar' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onDeleteEvent(event.id || 0)}
                          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 h-auto rounded-lg border transition-colors hover:bg-red-50"
                          style={{ borderColor: '#EF4444' + '40', color: '#EF4444' }}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span className="text-xs font-medium hidden sm:inline">Delete</span>
                        </Button>
                      )}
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
