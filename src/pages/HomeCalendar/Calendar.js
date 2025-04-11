"use client";

import { useState } from "react";
import { Views } from "react-big-calendar";
import moment from "moment";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MyCalendar = () => {
  const views = [
    { id: Views.DAY, label: 'Day' },
    { id: Views.WEEK, label: 'Week' },
    { id: Views.MONTH, label: 'Month' },
    { id: Views.YEAR, label: 'Year' }
  ];

  const [view, setView] = useState(views[0].id);
  const [date, setDate] = useState(new Date());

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
    const currentView = views.find(v => v.id === view);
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
                  onClick={() => setView(v.id)}
                  className={`px-6 py-2 text-center font-medium text-sm transition-colors
                    ${view === v.id 
                      ? 'border-b-2 border-primary text-primary bg-primary/5' 
                      : 'text-muted-foreground hover:text-primary hover:bg-gray-50'
                    }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* View Display */}
          <div className="flex items-center justify-center h-[600px] text-3xl font-semibold text-muted-foreground">
            {getCurrentViewLabel()} View
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MyCalendar;
