"use client";

import { useState } from "react";
import { Calendar, Views } from "react-big-calendar";
import { momentLocalizer } from "react-big-calendar";
import moment from "moment";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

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
      start: new Date(2024, 2, 20, 10, 0), // Year, Month (0-based), Day, Hour, Minute
      end: new Date(2024, 2, 20, 11, 0),
    }
  ];

  const handleNavigate = (action) => {
    let newDate = new Date(date);
    switch (action) {
      case 'PREV':
        newDate = moment(date).subtract(1, 'day').toDate();
        break;
      case 'NEXT':
        newDate = moment(date).add(1, 'day').toDate();
        break;
      case 'TODAY':
        newDate = new Date();
        break;
    }
    setDate(newDate);
  };

  const getCurrentViewLabel = () => {
    const currentView = views.find(v => v.id === selectedView);
    return currentView ? currentView.label : 'Day';
  };

  return (
    <Card className="w-full max-w-[1200px] mx-auto shadow-lg">
      <CardContent className="p-0">
        <div className="flex flex-col">
          {/* Header with Navigation and Tabs */}
          <div className="flex items-center border-b border-gray-200 px-6 py-4">
            {/* Left side - Navigation and Date */}
            <div className="flex items-center space-x-8">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => handleNavigate('PREV')}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleNavigate('NEXT')}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <Button variant="outline" onClick={() => handleNavigate('TODAY')}>Today</Button>
              <div className="flex flex-col">
                <span className="text-lg font-semibold">{moment(date).format("MMMM YYYY")}</span>
                <span className="text-sm text-muted-foreground">Week {moment(date).week()}</span>
              </div>
            </div>

            {/* Right side - View Tabs */}
            <div className="flex ml-auto">
              {views.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedView(v.id)}
                  className={`px-6 py-2 text-center font-medium text-sm transition-colors
                    ${selectedView === v.id 
                      ? 'border-b-2 border-primary text-primary bg-primary/5' 
                      : 'text-muted-foreground hover:text-primary hover:bg-gray-50'
                    }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="h-[600px] p-4">
            {selectedView === 'day' ? (
              <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                view={Views.DAY}
                views={[Views.DAY]}
                date={date}
                onNavigate={(date) => setDate(date)}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-3xl font-semibold text-primary">
                {getCurrentViewLabel()} View
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MyCalendar;
