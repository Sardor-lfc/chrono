"use client";

import { useEffect, useCallback, useMemo, useState } from "react";
import "@/app/globals.css";
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isSameMonth, addDays, subDays, startOfMonth, endOfMonth } from "date-fns";

// Import types
import { CalendarProps } from "@/types/calendar-types";

// Import components
import {
  CalendarHeader,
  ProductivityTabs,
  FormModals,
  useCalendarState,
  useCalendarHandlers,
  useCalendarNavigation
} from "./components";
import SuccessModal from "@/components/calendar/SuccessModal";
import PDFReportsModal from "@/components/calendar/PDFReportsModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CalendarEvent } from "@/types/calendar-types";

// Import utils
import {
  generateCalendarEvents
} from "@/lib/calendar/calendarUtils";

const Calendar = ({ onStatsChange = () => {} }: CalendarProps) => {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  
  // Use custom hooks for state management
  const state = useCalendarState();
  const handlers = useCalendarHandlers(
    state.setActivities,
    state.setClientEntries,
    state.setProjectEntries,
    state.setTaskEntries,
    state.setSessions,
    state.setSuccessModal,
    state.setShowActivityForm,
    state.setShowClientForm,
    state.setShowProjectForm,
    state.setShowTaskForm,
    state.setShowSessionForm,
    state.setEditingActivity,
    state.setEditingClient,
    state.setEditingProject,
    state.setEditingTask,
    state.setEditingSession
  );
  const navigation = useCalendarNavigation(
    state.setDate,
    state.setShowActivityForm,
    state.setShowClientForm,
    state.setShowProjectForm,
    state.setShowTaskForm,
    state.setShowSessionForm,
    () => console.log('Planned session form'), // Placeholder
    () => console.log('Plan schedule form'),   // Placeholder
    () => console.log('Refresh schedule'),     // Placeholder
    () => console.log('Clear schedule')        // Placeholder
  );

  // Load initial data from backend when component mounts
  useEffect(() => {
    handlers.loadInitialData();
  }, []); // Empty dependency array means this runs once on mount

  // Memoize calendar events
  const events = useMemo(() => 
    generateCalendarEvents(
      state.activities, 
      state.clientEntries, 
      state.projectEntries, 
      state.taskEntries, 
      state.sessions,
      state.useCreatedAtDate
    ),
    [state.activities, state.clientEntries, state.projectEntries, state.taskEntries, state.sessions, state.useCreatedAtDate]
  );
  
  // Send stats to parent component when they change
  const handleStatsChange = useCallback((stats: any) => {
    if (onStatsChange) {
      onStatsChange(stats);
    }
  }, [onStatsChange]);

  useEffect(() => {
    handleStatsChange({}); // Empty stats since we removed daily stats
  }, [handleStatsChange]);

  // Listen for PDF reports modal open event
  useEffect(() => {
    const handleOpenPDFReports = () => {
      state.setShowPDFReports(true);
    };

    window.addEventListener('openPDFReports', handleOpenPDFReports);
    return () => {
      window.removeEventListener('openPDFReports', handleOpenPDFReports);
    };
  }, [state.setShowPDFReports]);

  // Event handlers for calendar events
  const handleEditEvent = (data: any) => {
    navigation.handleEditEvent(
      data,
      handlers.handleEditActivity,
      handlers.handleEditClient,
      handlers.handleEditProject,
      handlers.handleEditTask,
      handlers.handleEditSession
    );
  };

  const handleDeleteEvent = (id: number) => {
    navigation.handleDeleteEvent(
      id,
      state.activeTab,
      handlers.handleDeleteActivity,
      handlers.handleDeleteClient,
      handlers.handleDeleteProject,
      handlers.handleDeleteTask,
      handlers.handleDeleteSession
    );
  };

  // Handle menu actions from productivity tabs
  const handleMenuAction = (action: string) => {
    switch (action) {
      case 'addActivity':
        state.setShowActivityForm(true);
        break;
      case 'addClient':
        state.setShowClientForm(true);
        break;
      case 'addProject':
        state.setShowProjectForm(true);
        break;
      case 'addTask':
        state.setShowTaskForm(true);
        break;
      case 'addSession':
        state.setShowSessionForm(true);
        break;
      case 'addPlannedSession':
        console.log('Add planned session');
        break;
      case 'addPlanSchedule':
        console.log('Add plan schedule');
        break;
      case 'refreshSchedule':
        handlers.loadInitialData();
        break;
      case 'clearSchedule':
        console.log('Clear schedule');
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  // Handle date change from month popup
  const handleDateChange = (newDate: Date) => {
    state.setDate(newDate);
  };

  // Handle quick add action
  const handleQuickAdd = () => {
    // Show a simple dialog to choose what to add
    const action = prompt('What would you like to add?\n1. Activity\n2. Client\n3. Project\n4. Task\n5. Session\n\nEnter the number (1-5):');
    
    switch (action) {
      case '1':
        state.setShowActivityForm(true);
        break;
      case '2':
        state.setShowClientForm(true);
        break;
      case '3':
        state.setShowProjectForm(true);
        break;
      case '4':
        state.setShowTaskForm(true);
        break;
      case '5':
        state.setShowSessionForm(true);
        break;
      default:
        console.log('Invalid selection');
    }
  };

  // Get events for a specific date
  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(new Date(event.start), date));
  };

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

  // Render day view
  const renderDayView = () => {
    const dayEvents = getEventsForDate(state.date);
    
    return (
      <div className="flex-1 p-4">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {format(state.date, "EEEE, MMMM d, yyyy")}
          </h2>
          <p className="text-sm text-gray-500">
            {dayEvents.length} event{dayEvents.length !== 1 ? 's' : ''}
          </p>
        </div>
        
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
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-3 h-3 rounded-full ${getEventColor(event.resource?.type || 'default')}`} />
                          <h3 className="font-medium text-gray-900">{event.title}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {event.resource?.type || 'event'}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {format(new Date(event.start), "HH:mm")} - {format(new Date(event.end), "HH:mm")}
                        </p>
                        {event.resource?.description && (
                          <p className="text-sm text-gray-500">{event.resource.description}</p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditEvent(event)}
                          className="h-8 w-8 p-0"
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteEvent(event.id || 0)}
                          className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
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
  };

  // Render week view
  const renderWeekView = () => {
    const weekStart = startOfWeek(state.date, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(state.date, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

    return (
      <div className="flex-1 p-4">
        <div className="grid grid-cols-7 gap-2 h-full">
          {weekDays.map((day, index) => {
            const dayEvents = getEventsForDate(day);
            const isToday = isSameDay(day, new Date());
            
            return (
              <div key={index} className="flex flex-col">
                <div className={`p-2 text-center border-b ${isToday ? 'bg-blue-50 border-blue-200' : 'border-gray-200'}`}>
                  <div className="text-sm font-medium text-gray-900">
                    {format(day, "EEE")}
                  </div>
                  <div className={`text-lg font-bold ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
                    {format(day, "d")}
                  </div>
                </div>
                
                <ScrollArea className="flex-1 p-2">
                  <div className="space-y-1">
                    {dayEvents.slice(0, 3).map((event, eventIndex) => (
                      <div
                        key={eventIndex}
                        className={`p-2 rounded text-xs text-white cursor-pointer hover:opacity-80 transition-opacity ${getEventColor(event.resource?.type || 'default')}`}
                        onClick={() => handleEditEvent(event)}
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
  };

  // Render month view
  const renderMonthView = () => {
    const monthStart = startOfMonth(state.date);
    const monthEnd = endOfMonth(state.date);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
    const monthDays = eachDayOfInterval({ start: startDate, end: endDate });

    const weeks = [];
    for (let i = 0; i < monthDays.length; i += 7) {
      weeks.push(monthDays.slice(i, i + 7));
    }

    return (
      <div className="flex-1 p-4">
        <div className="grid grid-cols-7 gap-1 h-full">
          {/* Day headers */}
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div key={day} className="p-2 text-center text-sm font-medium text-gray-500 border-b">
              {day}
            </div>
          ))}
          
          {/* Calendar days */}
          {weeks.map((week, weekIndex) => (
            week.map((day, dayIndex) => {
              const dayEvents = getEventsForDate(day);
              const isToday = isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, state.date);
              
              return (
                <div
                  key={`${weekIndex}-${dayIndex}`}
                  className={`min-h-[80px] p-1 border-r border-b ${
                    isToday ? 'bg-blue-50' : ''
                  } ${!isCurrentMonth ? 'bg-gray-50' : ''}`}
                >
                  <div className={`text-sm font-medium p-1 ${
                    isToday ? 'text-blue-600' : isCurrentMonth ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                    {format(day, "d")}
                  </div>
                  
                  <div className="space-y-1">
                    {dayEvents.slice(0, 2).map((event, eventIndex) => (
                      <div
                        key={eventIndex}
                        className={`p-1 rounded text-xs text-white cursor-pointer hover:opacity-80 transition-opacity ${getEventColor(event.resource?.type || 'default')}`}
                        onClick={() => handleEditEvent(event)}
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
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Calendar Header */}
      <CalendarHeader
        date={state.date}
        selectedView={view}
        onNavigate={(action) => {
          if (action === 'PREV') {
            const newDate = subDays(state.date, view === 'day' ? 1 : view === 'week' ? 7 : 30);
            state.setDate(newDate);
          } else if (action === 'NEXT') {
            const newDate = addDays(state.date, view === 'day' ? 1 : view === 'week' ? 7 : 30);
            state.setDate(newDate);
          } else if (action === 'TODAY') {
            state.setDate(new Date());
          }
        }}
        onViewChange={(newView) => setView(newView as 'day' | 'week' | 'month')}
        onDateChange={handleDateChange}
        onQuickAdd={handleQuickAdd}
      />

      {/* Productivity Tabs */}
      <ProductivityTabs
        activeTab={state.activeTab}
        onTabChange={state.setActiveTab}
        onMenuAction={handleMenuAction}
      />

      {/* Main calendar view */}
      <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {view === 'day' && renderDayView()}
        {view === 'week' && renderWeekView()}
        {view === 'month' && renderMonthView()}
      </div>

      {/* Success Modal */}
      <SuccessModal
        isOpen={state.successModal.isOpen}
        onClose={() => state.setSuccessModal(prev => ({ ...prev, isOpen: false }))}
        title={state.successModal.title}
        data={state.successModal.data}
      />

      {/* PDF Reports Modal */}
      <PDFReportsModal
        isOpen={state.showPDFReports}
        onClose={() => state.setShowPDFReports(false)}
        activities={state.activities}
        clientEntries={state.clientEntries}
        projectEntries={state.projectEntries}
        taskEntries={state.taskEntries}
        sessions={state.sessions}
      />

      {/* Form Modals */}
      <FormModals
        // Form visibility states
        showActivityForm={state.showActivityForm}
        showProjectForm={state.showProjectForm}
        showClientForm={state.showClientForm}
        showTaskForm={state.showTaskForm}
        showSessionForm={state.showSessionForm}
        showPlannedSessionForm={false} // Always false since we removed the state
        showPlanScheduleForm={false}   // Always false since we removed the state
        
        // Editing states
        editingActivity={state.editingActivity}
        editingClient={state.editingClient}
        editingProject={state.editingProject}
        editingTask={state.editingTask}
        editingSession={state.editingSession}
        
        // Event handlers
        onCloseActivityForm={() => {
          state.setShowActivityForm(false);
          state.setEditingActivity(null);
          state.setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCloseProjectForm={() => {
          state.setShowProjectForm(false);
          state.setEditingProject(null);
          state.setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCloseClientForm={() => {
          state.setShowClientForm(false);
          state.setEditingClient(null);
          state.setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCloseTaskForm={() => {
          state.setShowTaskForm(false);
          state.setEditingTask(null);
          state.setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCloseSessionForm={() => {
          state.setShowSessionForm(false);
          state.setEditingSession(null);
          state.setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onClosePlannedSessionForm={() => console.log('Close planned session form')} // Placeholder
        onClosePlanScheduleForm={() => console.log('Close plan schedule form')}     // Placeholder
        
        // Submit handlers
        onActivitySubmit={handlers.handleActivitySubmit}
        onProjectSubmit={handlers.handleProjectSubmit}
        onClientSubmit={handlers.handleClientSubmit}
        onTaskSubmit={handlers.handleTaskSubmit}
        onSessionSubmit={handlers.handleSessionSubmit}
        onPlannedSessionSubmit={() => console.log('Planned session submit')} // Placeholder
        onPlanScheduleSubmit={() => console.log('Plan schedule submit')}     // Placeholder
      />
    </div>
  );
};

export default Calendar;
