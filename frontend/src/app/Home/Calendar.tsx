"use client";

import { useEffect, useCallback, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import "@/app/globals.css";
import { addDays, subDays } from "date-fns";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

import { CalendarProps } from "./types";

import {
  CalendarHeader,
  ProductivityTabs,
  FormModals,
  useCalendarState,
  useCalendarHandlers,
  useCalendarNavigation
} from "./components";
import { DayView, WeekView, MonthView } from "./components/CalendarViews";
import { GanttView } from "./components/Gantt";
import SuccessModal from "./components/SuccessModal";
import PDFReportsModal from "./components/PDFReportsModal";
import ConfirmModal from "./components/ConfirmModal";
import DailyPlanPanel from "./components/DailyPlanPanel";
import { useDailyPlan } from "./hooks/useDailyPlan";

import { generateCalendarEvents } from "./lib";

const Calendar = ({ onStatsChange = () => {} }: CalendarProps) => {
  const { themeColors } = useTheme();
  const { t } = useTranslation();
  const [view, setView] = useState<'day' | 'week' | 'month' | 'gantt'>('week');
  const [showDailyPlan, setShowDailyPlan] = useState(false);
  const dailyPlan = useDailyPlan();

  // state for delete confirmation modal
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    eventId: number | null;
    eventType: string;
  }>({ isOpen: false, eventId: null, eventType: '' });

  const state = useCalendarState();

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

  const noopBooleanSetter: Dispatch<SetStateAction<boolean>> = () => undefined;
  const navigation = useMemo(() => useCalendarNavigation(
    state.setDate,
    state.setShowActivityForm,
    state.setShowClientForm,
    state.setShowProjectForm,
    state.setShowTaskForm,
    state.setShowSessionForm,
    noopBooleanSetter,
    noopBooleanSetter,
    handlers.loadInitialData,
    () => undefined
  ), [
    state.setDate,
    state.setShowActivityForm,
    state.setShowClientForm,
    state.setShowProjectForm,
    state.setShowTaskForm,
    state.setShowSessionForm,
    handlers.loadInitialData
  ]);

  // load data on mount
  useEffect(() => {
    const loadData = async () => {
      state.setIsLoading(true);
      await handlers.loadInitialData();
      state.setIsLoading(false);
    };
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // generate events from all data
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

  const handleStatsChange = useCallback((stats: any) => {
    if (onStatsChange) {
      onStatsChange(stats);
    }
  }, [onStatsChange]);

  useEffect(() => {
    handleStatsChange({});
  }, [handleStatsChange]);

  useEffect(() => {
    const handleOpenPDFReports = () => {
      state.setShowPDFReports(true);
    };
    window.addEventListener('openPDFReports', handleOpenPDFReports);
    return () => {
      window.removeEventListener('openPDFReports', handleOpenPDFReports);
    };
  }, [state.setShowPDFReports]);

  useEffect(() => {
    if (!state.successModal.isOpen) {
      const timeoutId = setTimeout(() => {
        handlers.loadInitialData();
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [state.successModal.isOpen, handlers]);

  // opens the edit form for an event
  const handleEditEvent = (data: any) => {
    const originalData = data.resource?.data;
    const eventType = data.resource?.type;

    if (!originalData) {
      console.error('No data found for editing');
      return;
    }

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

  // shows the delete confirmation modal
  const handleDeleteEvent = (id: number) => {
    const event = events.find(e => e.id === id);
    if (!event) {
      console.error('Event not found for deletion');
      return;
    }

    const eventType = event.resource?.type || 'event';
    setDeleteConfirm({ isOpen: true, eventId: id, eventType });
  };

  // actually deletes the event after confirmation
  const confirmDelete = async () => {
    const { eventId } = deleteConfirm;
    if (!eventId) return;

    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const eventType = event.resource?.type;
    const originalData = event.resource?.data;

    if (!originalData || !originalData.id) {
      console.error('No valid data found for deletion');
      setDeleteConfirm({ isOpen: false, eventId: null, eventType: '' });
      return;
    }

    try {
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

      await handlers.loadInitialData();

      state.setSuccessModal({
        isOpen: true,
        title: t.home.modals.deleted,
        data: { message: t.home.modals.deleteSuccess.replace('{eventType}', eventType) }
      });
    } catch (error) {
      console.error('Error deleting event:', error);
      state.setSuccessModal({
        isOpen: true,
        title: t.home.modals.error,
        data: { message: t.home.modals.deleteFailed.replace('{eventType}', eventType) }
      });
    }

    setDeleteConfirm({ isOpen: false, eventId: null, eventType: '' });
  };

  // handles menu actions from tabs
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
        state.setShowPlannedSessionForm(true);
        break;
      case 'addPlanSchedule':
        state.setShowPlanScheduleForm(true);
        break;
      case 'refreshSchedule':
        handlers.handleRefreshSchedule();
        break;
      case 'clearSchedule':
        handlers.handleClearSchedule();
        break;
      default:
        console.error('Unknown menu action:', action);
    }
  };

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

  const handleViewChange = (newView: 'day' | 'week' | 'month' | 'gantt') => {
    setView(newView);
  };

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: themeColors.background }}>

      <CalendarHeader
        date={state.date}
        selectedView={view}
        onNavigate={handleNavigate}
        onViewChange={handleViewChange}
        onExportPDF={() => state.setShowPDFReports(true)}
        onPlanMyDay={() => {
          setShowDailyPlan(true);
          if (!dailyPlan.plan) dailyPlan.generate();
        }}
      />

      <ProductivityTabs
        activeTab={state.activeTab}
        onTabChange={state.setActiveTab}
        onMenuAction={handleMenuAction}
      />

      <div
        className="flex-1 rounded-none sm:rounded-lg shadow-sm border overflow-hidden mx-0 sm:mx-0"
        style={{
          backgroundColor: themeColors.background,
          borderColor: themeColors.secondary + '40'
        }}
      >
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
        {view === 'gantt' && (
          <GanttView
            events={events}
            currentDate={state.date}
            onEditEvent={handleEditEvent}
            onRefresh={handlers.loadInitialData}
          />
        )}
      </div>

      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        title={t.home.modals.deleteEvent}
        message={t.home.modals.deleteConfirmMessage.replace('{eventType}', deleteConfirm.eventType)}
        confirmText={t.home.modals.delete}
        cancelText={t.home.modals.cancel}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, eventId: null, eventType: '' })}
        type="danger"
      />

      <SuccessModal
        isOpen={state.successModal.isOpen}
        onClose={() => state.setSuccessModal(prev => ({ ...prev, isOpen: false }))}
        title={state.successModal.title}
        data={state.successModal.data}
      />

      <PDFReportsModal
        isOpen={state.showPDFReports}
        onClose={() => state.setShowPDFReports(false)}
        activities={state.activities}
        clientEntries={state.clientEntries}
        projectEntries={state.projectEntries}
        taskEntries={state.taskEntries}
        sessions={state.sessions}
      />

      <DailyPlanPanel
        isOpen={showDailyPlan}
        plan={dailyPlan.plan}
        loading={dailyPlan.loading}
        error={dailyPlan.error}
        onClose={() => setShowDailyPlan(false)}
        onGenerate={dailyPlan.generate}
        onAccept={async () => {
          await dailyPlan.accept();
          setShowDailyPlan(false);
        }}
        onRemoveBlock={dailyPlan.removeBlock}
      />

      <FormModals
        showActivityForm={state.showActivityForm}
        showProjectForm={state.showProjectForm}
        showClientForm={state.showClientForm}
        showTaskForm={state.showTaskForm}
        showSessionForm={state.showSessionForm}
        showPlannedSessionForm={state.showPlannedSessionForm}
        showPlanScheduleForm={state.showPlanScheduleForm}

        selectedDate={state.date}

        editingActivity={state.editingActivity}
        editingClient={state.editingClient}
        editingProject={state.editingProject}
        editingTask={state.editingTask}
        editingSession={state.editingSession}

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
        onClosePlannedSessionForm={() => {
          state.setShowPlannedSessionForm(false);
        }}
        onClosePlanScheduleForm={() => {
          state.setShowPlanScheduleForm(false);
        }}

        onActivitySubmit={async (data) => {
          await handlers.handleActivitySubmit(data);
          await handlers.loadInitialData();
        }}
        onProjectSubmit={async (data) => {
          await handlers.handleProjectSubmit(data);
          await handlers.loadInitialData();
        }}
        onClientSubmit={async (data) => {
          await handlers.handleClientSubmit(data);
          await handlers.loadInitialData();
        }}
        onTaskSubmit={async (data) => {
          await handlers.handleTaskSubmit(data);
          await handlers.loadInitialData();
        }}
        onSessionSubmit={async (data) => {
          await handlers.handleSessionSubmit(data);
          await handlers.loadInitialData();
        }}
        onPlannedSessionSubmit={async (data) => {
          await handlers.handlePlannedSessionSubmit(data);
          state.setShowPlannedSessionForm(false);
        }}
        onPlanScheduleSubmit={async (data) => {
          await handlers.handlePlanScheduleSubmit(data);
          state.setShowPlanScheduleForm(false);
        }}
      />
    </div>
  );
};

export default Calendar;
