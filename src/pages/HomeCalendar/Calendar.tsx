"use client";

import { useState } from "react";
import { Calendar as BigCalendar, Views } from "react-big-calendar";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { localizer } from "@/lib/localizer";
import "react-big-calendar/lib/css/react-big-calendar.css";
import styles from "./Calendar.module.css";

interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
}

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
    <Card className="w-full max-w-[1200px] mx-auto shadow-lg">
      <CardContent className="p-0">
        <div className="flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-4 bg-white">
            {/* Left side - Navigation */}
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                className="bg-white hover:bg-gray-100"
                onClick={() => handleNavigate('TODAY')}
              >
                Today
              </Button>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-white hover:bg-gray-100"
                  onClick={() => handleNavigate('PREV')}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  className="bg-white hover:bg-gray-100"
                  onClick={() => handleNavigate('NEXT')}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-col ml-4">
                <span className="text-lg font-semibold">{format(date, "MMMM yyyy")}</span>
                <span className="text-sm text-gray-500">Week {format(date, "w")}</span>
              </div>
            </div>

            {/* Right side - View Tabs */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              {views.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedView(v.id)}
                  className={`
                    px-4 py-2 text-sm font-medium rounded-md transition-colors
                    ${selectedView === v.id 
                      ? 'bg-white text-black shadow-sm' 
                      : 'text-gray-600 hover:text-black'
                    }
                  `}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="h-[600px] p-4 bg-white">
            {selectedView === 'day' ? (
              <div className={styles.calendar}>
                <BigCalendar
                  localizer={localizer}
                  events={events}
                  startAccessor="start"
                  endAccessor="end"
                  view={Views.DAY}
                  views={[Views.DAY]}
                  date={date}
                  onNavigate={(newDate: Date) => setDate(newDate)}
                />
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-2xl font-semibold text-gray-600">
                {views.find(v => v.id === selectedView)?.label} View
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MyCalendar;
