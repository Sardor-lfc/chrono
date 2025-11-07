"use client";

import { useEffect, useCallback, useMemo, useState } from "react";
import "@/app/globals.css";
import { addDays, subDays } from "date-fns";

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
} from "@/components/calendar";
import { DayView, WeekView, MonthView } from "@/components/calendar/CalendarViews";
import SuccessModal from "@/components/calendar/SuccessModal";
import PDFReportsModal from "@/components/calendar/PDFReportsModal";

// Import utils
import {
  generateCalendarEvents
} from "@/lib/calendar/calendarUtils";


const Calendar = ({ onStatsChange = () => {} }: CalendarProps) => {
  // Current view state (day, week, or month)
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  
  // Use custom hooks for state management
  const state = useCalendarState();
  
  // Memoize handlers to prevent unnecessary recreations
  const handlers = useMemo(() => useCalendarHandlers(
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
  ), [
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
  ]);
  const navigation = useMemo(() => useCalendarNavigation(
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
  ), [
    state.setDate,
    state.setShowActivityForm,
    state.setShowClientForm,
    state.setShowProjectForm,
    state.setShowTaskForm,
    state.setShowSessionForm
  ]);

  /**
   * Load initial data from backend when component mounts
   * This fetches all calendar data (activities, clients, projects, etc.)
   */
  useEffect(() => {
    handlers.loadInitialData();
  }, []); // Empty dependency array means this runs once on mount

  // Remove the periodic refresh that was causing the infinite loop
  // The data will be refreshed when:
  // 1. User performs actions (add/edit/delete)
  // 2. Success modal closes
  // 3. Component mounts

  /**
   * Generate calendar events from all data sources
   * This combines activities, clients, projects, tasks, and sessions into calendar events
   */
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
  
  /**
   * Send stats to parent component when they change
   * This allows other parts of the application to know about calendar changes
   */
  const handleStatsChange = useCallback((stats: any) => {
    if (onStatsChange) {
      onStatsChange(stats);
    }
  }, [onStatsChange]);

  // Only run this effect once on mount, not on every render
  useEffect(() => {
    handleStatsChange({}); // Empty stats since we removed daily stats
  }, []); // Empty dependency array to run only once

  /**
   * Listen for PDF reports modal open event
   * This allows other components to trigger the PDF reports modal
   */
  useEffect(() => {
    const handleOpenPDFReports = () => {
      state.setShowPDFReports(true);
    };

    window.addEventListener('openPDFReports', handleOpenPDFReports);
    return () => {
      window.removeEventListener('openPDFReports', handleOpenPDFReports);
    };
  }, [state.setShowPDFReports]);

  /**
   * Refresh data when success modal is closed
   * This ensures the calendar shows the latest data after any operation
   */
  useEffect(() => {
    if (!state.successModal.isOpen) {
      // Refresh data when modal closes to ensure latest data is displayed
      // Only refresh if the modal was previously open (to avoid initial load)
      const timeoutId = setTimeout(() => {
        handlers.loadInitialData();
      }, 100); // Small delay to ensure modal is fully closed
      
      return () => clearTimeout(timeoutId);
    }
  }, [state.successModal.isOpen]); // Remove handlers.loadInitialData from dependencies

  /**
   * Handle edit event action
   * This opens the appropriate form with the event data for editing
   * @param data - The calendar event data to edit
   */
  const handleEditEvent = (data: any) => {
    console.log('Edit event triggered:', data);
    
    // Extract the original data from the event
    const originalData = data.resource?.data;
    const eventType = data.resource?.type;
    
    if (!originalData) {
      console.error('No data found for editing');
      return;
    }

    console.log('Editing event type:', eventType, 'with data:', originalData);

    // Set the editing state based on event type
    switch (eventType) {
      case 'activity':
        state.setEditingActivity(originalData);
        state.setShowActivityForm(true);
        break;
      case 'client':
        state.setEditingClient(originalData);
        state.setShowClientForm(true);
        break;
      case 'project':
        state.setEditingProject(originalData);
        state.setShowProjectForm(true);
        break;
      case 'task':
        state.setEditingTask(originalData);
        state.setShowTaskForm(true);
        break;
      case 'session':
        state.setEditingSession(originalData);
        state.setShowSessionForm(true);
        break;
      default:
        console.error('Unknown event type:', eventType);
    }
  };

  /**
   * Handle delete event action
   * This confirms deletion and removes the event from the database
   * @param id - The ID of the event to delete
   */
  const handleDeleteEvent = async (id: number) => {
    console.log('Delete event triggered for ID:', id);
    
    // Find the event by ID
    const event = events.find(e => e.id === id);
    if (!event) {
      console.error('Event not found for deletion');
      return;
    }

    const eventType = event.resource?.type;
    const originalData = event.resource?.data;

    console.log('Deleting event type:', eventType, 'with data:', originalData);

    if (!originalData || !originalData.id) {
      console.error('No valid data found for deletion');
      return;
    }

    // Confirm deletion with user
    const confirmed = window.confirm(`Are you sure you want to delete this ${eventType}?`);
    if (!confirmed) return;

    try {
      console.log('Proceeding with deletion of', eventType, 'with ID:', originalData.id);
      
      // Call the appropriate delete handler based on event type
      switch (eventType) {
        case 'activity':
          await handlers.handleDeleteActivity(originalData.id);
          break;
        case 'client':
          await handlers.deleteClient(originalData.id);
          break;
        case 'project':
          await handlers.handleDeleteProject(originalData.id);
          break;
        case 'task':
          await handlers.handleDeleteTask(originalData.id);
          break;
        case 'session':
          await handlers.handleDeleteSession(originalData.id);
          break;
        default:
          console.error('Unknown event type for deletion:', eventType);
          return;
      }

      console.log('Deletion successful, refreshing data...');
      
      // Refresh data after successful deletion
      await handlers.loadInitialData();
      
      // Show success message
      state.setSuccessModal({
        isOpen: true,
        title: 'Success',
        data: { message: `${eventType} deleted successfully` }
      });
    } catch (error) {
      console.error('Error deleting event:', error);
      state.setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: `Failed to delete ${eventType}` }
      });
    }
  };

  /**
   * Handle menu actions from productivity tabs
   * This processes actions when users click on the three-dots menu
   * @param action - The action that was selected from the menu
   */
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

  /**
   * Handle navigation actions (Previous, Next, Today)
   * This moves the calendar to different dates based on the current view
   * @param action - The navigation action to perform
   */
  const handleNavigate = (action: 'PREV' | 'NEXT' | 'TODAY') => {
    if (action === 'PREV') {
      const newDate = subDays(state.date, view === 'day' ? 1 : view === 'week' ? 7 : 30);
      state.setDate(newDate);
    } else if (action === 'NEXT') {
      const newDate = addDays(state.date, view === 'day' ? 1 : view === 'week' ? 7 : 30);
      state.setDate(newDate);
    } else if (action === 'TODAY') {
      state.setDate(new Date());
    }
  };

  /**
   * Handle view change (Day/Week/Month)
   * This switches between different calendar views
   * @param newView - The view to switch to
   */
  const handleViewChange = (newView: 'day' | 'week' | 'month') => {
    setView(newView);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      
      {/* Calendar Header - Navigation and View Controls */}
      <CalendarHeader
        date={state.date}
        selectedView={view}
        onNavigate={handleNavigate}
        onViewChange={handleViewChange}
        onExportPDF={() => state.setShowPDFReports(true)}
      />

      {/* Productivity Tabs - Filter and Add Data */}
      <ProductivityTabs
        activeTab={state.activeTab}
        onTabChange={state.setActiveTab}
        onMenuAction={handleMenuAction}
      />

      {/* Main Calendar View - Displays Events */}
      <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {view === 'day' && (
          <DayView
            events={events}
            currentDate={state.date}
            onEditEvent={handleEditEvent}
            onDeleteEvent={handleDeleteEvent}
          />
        )}
        {view === 'week' && (
          <WeekView
            events={events}
            currentDate={state.date}
            onEditEvent={handleEditEvent}
          />
        )}
        {view === 'month' && (
          <MonthView
            events={events}
            currentDate={state.date}
            onEditEvent={handleEditEvent}
          />
        )}
      </div>

      {/* Success Modal - Shows operation results */}
      <SuccessModal
        isOpen={state.successModal.isOpen}
        onClose={() => state.setSuccessModal(prev => ({ ...prev, isOpen: false }))}
        title={state.successModal.title}
        data={state.successModal.data}
      />

      {/* PDF Reports Modal - For generating reports */}
      <PDFReportsModal
        isOpen={state.showPDFReports}
        onClose={() => state.setShowPDFReports(false)}
        activities={state.activities}
        clientEntries={state.clientEntries}
        projectEntries={state.projectEntries}
        taskEntries={state.taskEntries}
        sessions={state.sessions}
      />

      {/* Form Modals - For adding and editing data */}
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
        
        // Event handlers for closing forms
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
        
        // Submit handlers with data refresh
        onActivitySubmit={async (data) => {
          await handlers.handleActivitySubmit(data);
          // Refresh all data after successful submission
          await handlers.loadInitialData();
        }}
        onProjectSubmit={async (data) => {
          await handlers.handleProjectSubmit(data);
          // Refresh all data after successful submission
          await handlers.loadInitialData();
        }}
        onClientSubmit={async (data) => {
          await handlers.handleClientSubmit(data);
          // Refresh all data after successful submission
          await handlers.loadInitialData();
        }}
        onTaskSubmit={async (data) => {
          await handlers.handleTaskSubmit(data);
          // Refresh all data after successful submission
          await handlers.loadInitialData();
        }}
        onSessionSubmit={async (data) => {
          await handlers.handleSessionSubmit(data);
          // Refresh all data after successful submission
          await handlers.loadInitialData();
        }}
        onPlannedSessionSubmit={() => console.log('Planned session submit')} // Placeholder
        onPlanScheduleSubmit={() => console.log('Plan schedule submit')}     // Placeholder
      />
    </div>
  );
};

export default Calendar;
