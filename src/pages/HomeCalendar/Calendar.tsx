"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Calendar as BigCalendar, Views } from "react-big-calendar";
import { format, addMinutes, startOfDay, set, addHours } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  MoreVertical 
} from "lucide-react";
import { localizer } from "@/lib/localizer";
import "react-big-calendar/lib/css/react-big-calendar.css";
import styles from "./Calendar.module.css";

interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
}

interface TimeIndicator {
  top: number;
  left: number;
  time: string;
  visible: boolean;
}

interface DayColumnProps {
  title: string;
  showMoreIcon?: boolean;
}

const DayColumn = ({ title, showMoreIcon = false }: DayColumnProps) => (
  <div className={styles.column}>
    <div className={styles.columnHeader}>
      {title}
      {showMoreIcon && (
        <MoreVertical 
          className={styles.columnHeaderIcon} 
          size={18}
          onClick={() => console.log(`${title} options clicked`)}
        />
      )}
    </div>
    <div className={styles.columnContent}>
      {/* Content will be added here */}
    </div>
  </div>
);

const TimeColumn = () => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  return (
    <div className={styles.timeColumn}>
      <div style={{ height: '49px' }} /> {/* Header spacing */}
      {hours.map(hour => (
        <div 
          key={hour} 
          style={{ 
            height: '80px',
            display: 'flex',
            alignItems: 'start',
            paddingTop: '8px'
          }}
        >
          {format(addHours(startOfDay(new Date()), hour), 'HH:mm')}
        </div>
      ))}
    </div>
  );
};

const MyCalendar = () => {
  const views = [
    { id: 'day', label: 'Day' },
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
    { id: 'year', label: 'Year' }
  ];

  const [selectedView, setSelectedView] = useState('day');
  const [date, setDate] = useState(new Date());
  
  const events = [
    {
      title: 'Event Title',
      start: new Date(2024, 2, 20, 10, 0),
      end: new Date(2024, 2, 20, 11, 0),
    }
  ];

  const [timeIndicator, setTimeIndicator] = useState<TimeIndicator>({
    top: 0,
    left: 0,
    time: '',
    visible: false
  });
  const calendarRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const addTimeDataAttributes = useCallback(() => {
    const timeSlots = document.querySelectorAll('.rbc-timeslot-group');
    timeSlots.forEach((group, index) => {
      const slots = group.querySelectorAll('.rbc-time-slot');
      const startTime = addMinutes(startOfDay(date), index * 30);
      
      slots.forEach((slot, slotIndex) => {
        const slotTime = addMinutes(startTime, slotIndex * 15);
        const timeString = format(slotTime, 'HH:mm');
        slot.setAttribute('data-time', timeString);
      });
    });
  }, [date]);

  const handleMouseMove = useCallback((e: Event) => {
    if (!calendarRef.current || !containerRef.current) return;
    const mouseEvent = e as MouseEvent;

    const calendar = calendarRef.current;
    const timeContent = calendar.querySelector('.rbc-time-content');
    if (!timeContent) return;

    const rect = timeContent.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    
    // Calculate relative position within the calendar
    const relativeY = mouseEvent.clientY - rect.top;
    const totalHeight = rect.height;
    const totalMinutes = (relativeY / totalHeight) * (24 * 60);
    
    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.floor(totalMinutes % 60);
    
    const time = format(
      set(new Date(), { hours, minutes, seconds: 0, milliseconds: 0 }),
      'HH:mm'
    );

    // Check if mouse is within the calendar content area
    if (relativeY >= 0 && relativeY <= rect.height) {
      setTimeIndicator({
        top: mouseEvent.clientY,
        left: containerRect.left,
        time,
        visible: true
      });
    } else {
      setTimeIndicator(prev => ({ ...prev, visible: false }));
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTimeIndicator(prev => ({ ...prev, visible: false }));
  }, []);

  useEffect(() => {
    // Initial application
    const timer = setTimeout(addTimeDataAttributes, 100);

    // Add event listener for calendar updates
    const calendar = document.querySelector('.rbc-calendar');
    if (calendar) {
      const observer = new MutationObserver(addTimeDataAttributes);
      observer.observe(calendar, { 
        childList: true, 
        subtree: true 
      });

      return () => {
        clearTimeout(timer);
        observer.disconnect();
      };
    }

    return () => clearTimeout(timer);
  }, [date, selectedView, addTimeDataAttributes]);

  useEffect(() => {
    const calendar = calendarRef.current?.querySelector('.rbc-time-content');
    if (calendar) {
      calendar.addEventListener('mousemove', handleMouseMove);
      calendar.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        calendar.removeEventListener('mousemove', handleMouseMove);
        calendar.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [handleMouseMove, handleMouseLeave]);

  const handleNavigate = (action: 'PREV' | 'NEXT' | 'TODAY') => {
    const newDate = new Date(date);
    switch (action) {
      case 'PREV':
        newDate.setDate(newDate.getDate() - 1);
        break;
      case 'NEXT':
        newDate.setDate(newDate.getDate() + 1);
        break;
      case 'TODAY':
        return setDate(new Date());
    }
    setDate(newDate);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage your schedule and events in one place
          </p>
        </div>

        <Card className="backdrop-blur-sm bg-white/90 shadow-xl rounded-xl border-0">
          <CardContent className="p-0">
            <div className="flex flex-col">
              {/* Calendar Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 p-6">
                {/* Left side - Navigation */}
                <div className="flex items-center space-x-6 mb-4 sm:mb-0">
                  <Button 
                    variant="outline" 
                    className="bg-white hover:bg-gray-50 border-gray-200 text-gray-700 hover:text-gray-900 transition-colors"
                    onClick={() => handleNavigate('TODAY')}
                  >
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Today
                  </Button>
                  <div className="flex items-center space-x-3">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="bg-white hover:bg-gray-50 border-gray-200"
                      onClick={() => handleNavigate('PREV')}
                    >
                      <ChevronLeft className="h-4 w-4 text-gray-600" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon"
                      className="bg-white hover:bg-gray-50 border-gray-200"
                      onClick={() => handleNavigate('NEXT')}
                    >
                      <ChevronRight className="h-4 w-4 text-gray-600" />
                    </Button>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-semibold text-gray-900">{format(date, "MMMM yyyy")}</span>
                    <span className="text-sm text-gray-500">Week {format(date, "w")}</span>
                  </div>
                </div>

                {/* Right side - View Tabs */}
                <div className="inline-flex p-1 bg-gray-100/80 rounded-lg">
                  {views.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedView(v.id)}
                      className={`
                        px-4 py-2 text-sm font-medium rounded-md transition-all duration-200
                        ${selectedView === v.id 
                          ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-900/5' 
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                        }
                      `}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calendar Content */}
              <div className="p-6 bg-white rounded-b-xl">
                <div className="h-[700px]" ref={containerRef}>
                  {selectedView === 'day' ? (
                    <div className={styles.dayViewContainer}>
                      <div className={styles.calendarSection}>
                        <div className={styles.columnHeader}>Calendar</div>
                        <div className={styles.columnContent}>
                          <div className={styles.calendar} ref={calendarRef}>
                            <BigCalendar
                              localizer={localizer}
                              events={events}
                              startAccessor="start"
                              endAccessor="end"
                              view={Views.DAY}
                              views={[Views.DAY]}
                              date={date}
                              onNavigate={(newDate: Date) => setDate(newDate)}
                              step={15}
                              timeslots={4}
                              toolbar={false}
                            />
                            {timeIndicator.visible && (
                              <>
                                <div 
                                  className={styles.timeIndicator}
                                  style={{ top: timeIndicator.top }}
                                >
                                  {timeIndicator.time}
                                </div>
                                <div 
                                  className={styles.timeIndicatorLine}
                                  style={{ top: timeIndicator.top }}
                                />
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <DayColumn title="Activity" showMoreIcon={true} />
                      <DayColumn title="Entries" showMoreIcon={true} />
                      <DayColumn title="Sessions" showMoreIcon={true} />
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <h3 className="text-2xl font-semibold text-gray-900">
                          {views.find(v => v.id === selectedView)?.label} View
                        </h3>
                        <p className="mt-2 text-gray-500">
                          This view is coming soon
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MyCalendar;
