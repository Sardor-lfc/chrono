"use client";

import React, { useRef } from 'react';
import { Calendar as BigCalendar, View, Views } from "react-big-calendar";
import { localizer } from "@/lib/localizer";
import CustomEvent from './CustomEvent';
import { CalendarEvent } from "@/types/calendar-types";

interface CalendarViewProps {
  events: CalendarEvent[];
  selectedView: View;
  date: Date;
  onNavigate: (newDate: Date) => void;
  onViewChange: (view: View) => void;
  onEditEvent: (data: any) => void;
  onDeleteEvent: (id: number) => void;
}

export default function CalendarView({
  events,
  selectedView,
  date,
  onNavigate,
  onViewChange,
  onEditEvent,
  onDeleteEvent
}: CalendarViewProps) {
  const calendarRef = useRef<HTMLDivElement>(null);

  const renderCalendarContent = () => {
    return (
      <div className="w-full h-full relative" ref={calendarRef}>
        <BigCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          view={selectedView}
          views={[Views.DAY, Views.WEEK, Views.MONTH, Views.AGENDA]}
          date={date}
          onNavigate={onNavigate}
          onView={onViewChange}
          step={15}
          timeslots={4}
          toolbar={false}
          className="rize-calendar"
          components={{
            event: (props) => (
              <CustomEvent 
                event={props.event} 
                onEdit={onEditEvent}
                onDelete={onDeleteEvent}
              />
            )
          }}
          eventPropGetter={(event) => {
            const type = event.resource?.type;
            let backgroundColor = '#3b82f6';
            let borderColor = '#2563eb';
            
            switch (type) {
              case 'activity':
                backgroundColor = '#3b82f6';
                borderColor = '#2563eb';
                break;
              case 'client':
                backgroundColor = '#10b981';
                borderColor = '#059669';
                break;
              case 'project':
                backgroundColor = '#8b5cf6';
                borderColor = '#7c3aed';
                break;
              case 'task':
                backgroundColor = '#f59e0b';
                borderColor = '#d97706';
                break;
              case 'session':
                backgroundColor = '#ef4444';
                borderColor = '#dc2626';
                break;
            }
            
            return {
              style: {
                backgroundColor,
                borderColor,
                color: 'white',
                border: `1px solid ${borderColor}`,
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '500',
                minHeight: '28px'
              }
            };
          }}
        />
      </div>
    );
  };

  return (
    <div className="flex-1 px-4 pb-4">
      <div className="w-full h-full">
        <div className="h-full bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm relative z-[1]">
          <div className="h-full p-4">
            {renderCalendarContent()}
          </div>
        </div>
      </div>
    </div>
  );
} 