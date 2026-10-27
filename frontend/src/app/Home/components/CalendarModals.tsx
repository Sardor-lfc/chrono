import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { useDailyPlan } from '../hooks/useDailyPlan';
import { useCalendarState } from './CalendarState';
import { useCalendarHandlers } from './CalendarHandlers';
import { useCalendarActions } from './CalendarActions';
import ConfirmModal from './ConfirmModal';
import SuccessModal from './SuccessModal';
import PDFReportsModal from './PDFReportsModal';
import DailyPlanPanel from './DailyPlanPanel';
import FormModals from './FormModals';
import TemplatesModal from './TemplatesModal';
import CalendarFeedsModal from './CalendarFeedsModal';

interface CalendarModalsProps {
  state: ReturnType<typeof useCalendarState>;
  handlers: ReturnType<typeof useCalendarHandlers>;
  actions: ReturnType<typeof useCalendarActions>;
  dailyPlan: ReturnType<typeof useDailyPlan>;
  onCalendarFeedsChanged: () => void;
  showDailyPlan: boolean;
  onCloseDailyPlan: () => void;
}

export default function CalendarModals({
  state,
  handlers,
  actions,
  dailyPlan,
  onCalendarFeedsChanged,
  showDailyPlan,
  onCloseDailyPlan
}: CalendarModalsProps) {
  const { t } = useTranslation();

  const closeForm = (
    setShow: (v: boolean) => void,
    clearEditing?: () => void
  ) => () => {
    setShow(false);
    clearEditing?.();
    state.setSuccessModal(prev => ({ ...prev, isOpen: false }));
  };

  const submitAndReload = (submit: (data: any) => Promise<void>) => async (data: any) => {
    await submit(data);
    await handlers.loadInitialData();
  };

  return (
    <>
      <ConfirmModal
        isOpen={actions.deleteConfirm.isOpen}
        title={t.home.modals.deleteEvent}
        message={t.home.modals.deleteConfirmMessage.replace('{eventType}', actions.deleteConfirm.eventType)}
        confirmText={t.home.modals.delete}
        cancelText={t.home.modals.cancel}
        onConfirm={actions.confirmDelete}
        onCancel={() => actions.setDeleteConfirm({ isOpen: false, eventId: null, eventType: '' })}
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
      />

      <DailyPlanPanel
        isOpen={showDailyPlan}
        plan={dailyPlan.plan}
        loading={dailyPlan.loading}
        error={dailyPlan.error}
        onClose={onCloseDailyPlan}
        onGenerate={dailyPlan.generate}
        onAccept={async () => {
          await dailyPlan.accept();
          onCloseDailyPlan();
        }}
        onRemoveBlock={dailyPlan.removeBlock}
      />

      {state.showTemplates && (
        <TemplatesModal
          selectedDate={state.date}
          onClose={() => state.setShowTemplates(false)}
          onChanged={handlers.loadInitialData}
        />
      )}

      {state.showCalendarFeeds && (
        <CalendarFeedsModal
          onClose={() => state.setShowCalendarFeeds(false)}
          onChanged={onCalendarFeedsChanged}
        />
      )}

      <FormModals
        showActivityForm={state.showActivityForm}
        showProjectForm={state.showProjectForm}
        showClientForm={state.showClientForm}
        showTaskForm={state.showTaskForm}
        showPlannedSessionForm={state.showPlannedSessionForm}
        showPlanScheduleForm={state.showPlanScheduleForm}
        selectedDate={state.date}
        editingActivity={state.editingActivity}
        editingClient={state.editingClient}
        editingProject={state.editingProject}
        editingTask={state.editingTask}
        onCloseActivityForm={closeForm(state.setShowActivityForm, () => state.setEditingActivity(null))}
        onCloseProjectForm={closeForm(state.setShowProjectForm, () => state.setEditingProject(null))}
        onCloseClientForm={closeForm(state.setShowClientForm, () => state.setEditingClient(null))}
        onCloseTaskForm={closeForm(state.setShowTaskForm, () => state.setEditingTask(null))}
        onClosePlannedSessionForm={() => state.setShowPlannedSessionForm(false)}
        onClosePlanScheduleForm={() => state.setShowPlanScheduleForm(false)}
        onActivitySubmit={submitAndReload(handlers.handleActivitySubmit)}
        onProjectSubmit={submitAndReload(handlers.handleProjectSubmit)}
        onClientSubmit={submitAndReload(handlers.handleClientSubmit)}
        onTaskSubmit={submitAndReload(handlers.handleTaskSubmit)}
        onPlannedSessionSubmit={async (data) => {
          await handlers.handlePlannedSessionSubmit(data);
          state.setShowPlannedSessionForm(false);
        }}
        onPlanScheduleSubmit={async (data) => {
          await handlers.handlePlanScheduleSubmit(data);
          state.setShowPlanScheduleForm(false);
        }}
      />
    </>
  );
}
