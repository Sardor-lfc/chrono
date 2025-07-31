"use client";

import { useEffect, useCallback, useMemo } from "react";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/app/globals.css";

// Import types
import { CalendarProps } from "@/types/calendar-types";

// Import components
import {
  CalendarHeader,
  ProductivityTabs,
  CalendarView,
  FormModals,
  useCalendarState,
  useCalendarHandlers,
  useCalendarNavigation
} from "./components";
import SuccessModal from "@/components/calendar/SuccessModal";
import PDFReportsModal from "@/components/calendar/PDFReportsModal";

// Import utils
import {
  generateCalendarEvents,
  calculateDailyStats
} from "@/lib/calendar/calendarUtils";

const Calendar = ({ onStatsChange = () => {} }: CalendarProps) => {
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
    state.setShowPlannedSessionForm,
    state.setShowPlanScheduleForm,
    handlers.handleRefreshSchedule,
    handlers.handleClearSchedule
  );

  // Load initial data from backend when component mounts
  useEffect(() => {
    handlers.loadInitialData();
  }, []); // Empty dependency array means this runs once on mount

  // Memoize calendar events and daily stats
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
  
  const dailyStats = useMemo(() => 
    calculateDailyStats(
      state.activities, 
      state.clientEntries, 
      state.projectEntries, 
      state.taskEntries, 
      state.sessions
    ),
    [state.activities, state.clientEntries, state.projectEntries, state.taskEntries, state.sessions]
  );

  // Send stats to parent component when they change
  const handleStatsChange = useCallback((stats: any) => {
    if (onStatsChange) {
      onStatsChange(stats);
    }
  }, [onStatsChange]);

  useEffect(() => {
    handleStatsChange(dailyStats);
  }, [dailyStats, handleStatsChange]);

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

  // Handle display mode toggle
  const handleToggleDisplayMode = useCallback(() => {
    state.setUseCreatedAtDate(prev => !prev);
  }, [state.setUseCreatedAtDate]);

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

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Calendar Header */}
      <CalendarHeader
        date={state.date}
        selectedView={state.selectedView}
        useCreatedAtDate={state.useCreatedAtDate}
        onNavigate={(action) => {
          if (action === 'PREV') {
            const newDate = new Date(state.date);
            newDate.setDate(newDate.getDate() - 1);
            state.setDate(newDate);
          } else if (action === 'NEXT') {
            const newDate = new Date(state.date);
            newDate.setDate(newDate.getDate() + 1);
            state.setDate(newDate);
          } else if (action === 'TODAY') {
            state.setDate(new Date());
          }
        }}
        onViewChange={state.setSelectedView}
        onToggleDisplayMode={handleToggleDisplayMode}
      />

      {/* Productivity Tabs */}
      <ProductivityTabs
        activeTab={state.activeTab}
        showTabPopup={state.showTabPopup}
        onTabChange={state.setActiveTab}
        onPopupToggle={state.setShowTabPopup}
        onMenuAction={navigation.handleMenuAction}
      />

      {/* Main calendar view */}
      <CalendarView
        events={events}
        selectedView={state.selectedView}
        date={state.date}
        onNavigate={state.setDate}
        onViewChange={state.setSelectedView}
        onEditEvent={handleEditEvent}
        onDeleteEvent={handleDeleteEvent}
      />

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
        showPlannedSessionForm={state.showPlannedSessionForm}
        showPlanScheduleForm={state.showPlanScheduleForm}
        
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
        onClosePlannedSessionForm={() => state.setShowPlannedSessionForm(false)}
        onClosePlanScheduleForm={() => state.setShowPlanScheduleForm(false)}
        
        // Submit handlers
        onActivitySubmit={handlers.handleActivitySubmit}
        onProjectSubmit={handlers.handleProjectSubmit}
        onClientSubmit={handlers.handleClientSubmit}
        onTaskSubmit={handlers.handleTaskSubmit}
        onSessionSubmit={handlers.handleSessionSubmit}
        onPlannedSessionSubmit={handlers.handlePlannedSessionSubmit}
        onPlanScheduleSubmit={handlers.handlePlanScheduleSubmit}
      />
    </div>
  );
};

export default Calendar;
