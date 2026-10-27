"use client";

import { useEffect, useCallback, useMemo, useState } from "react";
import "@/app/globals.css";
import { useTheme } from "@/contexts/ThemeContext";

import { CalendarProps } from "./types";

import {
  CalendarHeader,
  ProductivityTabs,
  CalendarModals,
  useCalendarState,
  useCalendarHandlers,
  useCalendarActions
} from "./components";
import { DayView, WeekView, MonthView } from "./components/CalendarViews";
import { GanttView } from "./components/Gantt";
import { useDailyPlan } from "./hooks/useDailyPlan";
import { useExternalEvents } from "./hooks/useExternalEvents";
import { generateCalendarEvents } from "./lib";

const Calendar = ({ onStatsChange = () => {} }: CalendarProps) => {
  const { themeColors } = useTheme();
  const [view, setView] = useState<'day' | 'week' | 'month' | 'gantt'>('week');
  const [showDailyPlan, setShowDailyPlan] = useState(false);
  const dailyPlan = useDailyPlan();

  const state = useCalendarState();
  const external = useExternalEvents(state.date);

  const handlers = useCalendarHandlers(
    state.setActivities,
    state.setClientEntries,
    state.setProjectEntries,
    state.setTaskEntries,
    state.setSuccessModal,
    state.setShowActivityForm,
    state.setShowClientForm,
    state.setShowProjectForm,
    state.setShowTaskForm,
    state.setEditingActivity,
    state.setEditingClient,
    state.setEditingProject,
    state.setEditingTask
  );

  const events = useMemo(() =>
    generateCalendarEvents(
      state.activities,
      state.clientEntries,
      state.projectEntries,
      state.taskEntries,
      state.useCreatedAtDate,
      external.events
    ),
    [state.activities, state.clientEntries, state.projectEntries, state.taskEntries, state.useCreatedAtDate, external.events]
  );

  const actions = useCalendarActions({ state, handlers, events, view, setView });

  useEffect(() => {
    const loadData = async () => {
      state.setIsLoading(true);
      await handlers.loadInitialData();
      state.setIsLoading(false);
    };
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStatsChange = useCallback((stats: any) => {
    if (onStatsChange) {
      onStatsChange(stats);
    }
  }, [onStatsChange]);

  useEffect(() => {
    handleStatsChange({});
  }, [handleStatsChange]);

  useEffect(() => {
    const handleOpenPDFReports = () => state.setShowPDFReports(true);
    window.addEventListener('openPDFReports', handleOpenPDFReports);
    return () => window.removeEventListener('openPDFReports', handleOpenPDFReports);
  }, [state.setShowPDFReports]);

  useEffect(() => {
    if (!state.successModal.isOpen) {
      const timeoutId = setTimeout(() => handlers.loadInitialData(), 100);
      return () => clearTimeout(timeoutId);
    }
  }, [state.successModal.isOpen, handlers]);

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: themeColors.background }}>
      <CalendarHeader
        date={state.date}
        selectedView={view}
        onNavigate={actions.handleNavigate}
        onViewChange={actions.handleViewChange}
        onExportPDF={() => state.setShowPDFReports(true)}
        onPlanMyDay={() => {
          setShowDailyPlan(true);
          if (!dailyPlan.plan) dailyPlan.generate();
        }}
      />

      <ProductivityTabs
        activeTab={state.activeTab}
        onTabChange={state.setActiveTab}
        onMenuAction={actions.handleMenuAction}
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
            onEditEvent={actions.handleEditEvent}
            onDeleteEvent={actions.handleDeleteEvent}
          />
        )}
        {view === 'week' && (
          <WeekView
            events={events}
            currentDate={state.date}
            onEditEvent={actions.handleEditEvent}
          />
        )}
        {view === 'month' && (
          <MonthView
            events={events}
            currentDate={state.date}
            onEditEvent={actions.handleEditEvent}
          />
        )}
        {view === 'gantt' && (
          <GanttView
            events={events.filter(e => e.resource?.type !== 'calendar')}
            currentDate={state.date}
            onEditEvent={actions.handleEditEvent}
            onRefresh={handlers.loadInitialData}
          />
        )}
      </div>

      <CalendarModals
        state={state}
        handlers={handlers}
        actions={actions}
        dailyPlan={dailyPlan}
        onCalendarFeedsChanged={external.reload}
        showDailyPlan={showDailyPlan}
        onCloseDailyPlan={() => setShowDailyPlan(false)}
      />
    </div>
  );
};

export default Calendar;
