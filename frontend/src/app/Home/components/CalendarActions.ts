import { useState } from 'react';
import { addDays, subDays, format, startOfWeek } from 'date-fns';
import { toast } from 'sonner';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { generateCalendarEvents } from '../lib';
import { useCalendarState } from './CalendarState';
import { useCalendarHandlers } from './CalendarHandlers';
import { copyActivities } from '@/lib/api/templates/templatesApi';
import type { ExternalEvent } from '@/lib/api/calendarFeeds/calendarFeedsApi';

type ViewType = 'day' | 'week' | 'month' | 'gantt';
type CalendarState = ReturnType<typeof useCalendarState>;
type CalendarHandlers = ReturnType<typeof useCalendarHandlers>;
type CalendarEvents = ReturnType<typeof generateCalendarEvents>;

interface UseCalendarActionsArgs {
  state: CalendarState;
  handlers: CalendarHandlers;
  events: CalendarEvents;
  view: ViewType;
  setView: (view: ViewType) => void;
}

// all the imperative bits of the calendar: editing, deleting, the toolbar menu and navigation
export function useCalendarActions({ state, handlers, events, view, setView }: UseCalendarActionsArgs) {
  const { t } = useTranslation();

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    eventId: number | null;
    eventType: string;
  }>({ isOpen: false, eventId: null, eventType: '' });

  const handleEditEvent = (data: any) => {
    const originalData = data.resource?.data;
    const eventType = data.resource?.type;
    if (!originalData) return;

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
      case 'calendar': {
        const ext = originalData as ExternalEvent;
        state.setEditingActivity({
          entryDate: ext.date,
          startTime: ext.startTime,
          endTime: ext.endTime,
          category: 'Meeting',
          description: ext.title,
        });
        state.setShowActivityForm(true);
        break;
      }
    }
  };

  const handleDeleteEvent = (id: number) => {
    const event = events.find(e => e.id === id);
    if (!event) return;
    const eventType = event.resource?.type || 'event';
    if (eventType === 'calendar') return;
    setDeleteConfirm({ isOpen: true, eventId: id, eventType });
  };

  const confirmDelete = async () => {
    const { eventId } = deleteConfirm;
    if (!eventId) return;

    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const eventType = event.resource?.type || 'event';
    const originalData = event.resource?.data;

    if (!originalData || !originalData.id) {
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
        default:
          return;
      }

      await handlers.loadInitialData();

      state.setSuccessModal({
        isOpen: true,
        title: t.home.modals.deleted,
        data: { message: t.home.modals.deleteSuccess.replace('{eventType}', eventType) }
      });
    } catch {
      state.setSuccessModal({
        isOpen: true,
        title: t.home.modals.error,
        data: { message: t.home.modals.deleteFailed.replace('{eventType}', eventType) }
      });
    }

    setDeleteConfirm({ isOpen: false, eventId: null, eventType: '' });
  };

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
      case 'addPlannedSession':
        state.setShowPlannedSessionForm(true);
        break;
      case 'addPlanSchedule':
        state.setShowPlanScheduleForm(true);
        break;
      case 'refreshSchedule':
        handlers.handleRefreshSchedule();
        break;
      case 'templates':
        state.setShowTemplates(true);
        break;
      case 'calendarFeeds':
        state.setShowCalendarFeeds(true);
        break;
      case 'copyPreviousDay':
        copyInto(subDays(state.date, 1), subDays(state.date, 1), state.date);
        break;
      case 'copyPreviousWeek': {
        const thisWeek = startOfWeek(state.date, { weekStartsOn: 1 });
        const lastWeek = subDays(thisWeek, 7);
        copyInto(lastWeek, addDays(lastWeek, 6), thisWeek);
        break;
      }
    }
  };

  const copyInto = async (from: Date, to: Date, target: Date) => {
    const day = (d: Date) => format(d, 'yyyy-MM-dd');
    try {
      const { copied } = await copyActivities(day(from), day(to), day(target));
      await handlers.loadInitialData();
      toast.success(copied === 0 ? 'Nothing new to copy' : `Copied ${copied} ${copied === 1 ? 'entry' : 'entries'}`);
    } catch {}
  };

  const handleNavigate = (action: 'PREV' | 'NEXT' | 'TODAY') => {
    const step = view === 'day' ? 1 : view === 'week' ? 7 : 30;
    if (action === 'PREV') {
      state.setDate(subDays(state.date, step));
    } else if (action === 'NEXT') {
      state.setDate(addDays(state.date, step));
    } else {
      state.setDate(new Date());
    }
  };

  const handleViewChange = (newView: ViewType) => setView(newView);

  return {
    deleteConfirm,
    setDeleteConfirm,
    handleEditEvent,
    handleDeleteEvent,
    confirmDelete,
    handleMenuAction,
    handleNavigate,
    handleViewChange
  };
}
