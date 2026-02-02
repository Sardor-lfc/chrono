"use client";

import { SessionFormData, PlannedSessionFormData, PlanScheduleFormData } from "../types";
import { fetchSessions, createSession } from "@/lib/api/calendar/calendarApi";
import { createSchedulePlan } from "@/lib/api/planning/schedulePlansApi";
import { authFetch } from "@/lib/api/fetchWithRetry";

interface PlaceholderHandlersDeps {
  setSessions: React.Dispatch<React.SetStateAction<SessionFormData[]>>;
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>;
  fetchSessions: () => Promise<void>;
}

export function usePlaceholderHandlers({
  setSessions,
  setSuccessModal,
  fetchSessions: refreshSessions
}: PlaceholderHandlersDeps) {

  const handlePlannedSessionSubmit = async (data: PlannedSessionFormData) => {
    try {
      const today = new Date().toISOString().split('T')[0];

      await createSession({
        entryDate: today,
        startTime: data.startTime,
        endTime: data.endTime,
        type: data.title || data.type
      });

      await refreshSessions();
      setSuccessModal({
        isOpen: true,
        title: 'Planned Session Added',
        data: { message: `Session "${data.title}" has been scheduled` }
      });
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not create planned session. Please try again.' }
      });
    }
  };

  const handlePlanScheduleSubmit = async (data: PlanScheduleFormData) => {
    if (!data.description?.trim()) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Please enter a schedule description' }
      });
      return;
    }

    try {
      await createSchedulePlan({ description: data.description });

      setSuccessModal({
        isOpen: true,
        title: 'Schedule Plan Saved',
        data: { message: 'Your schedule plan has been saved' }
      });
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save schedule plan' }
      });
    }
  };

  const handleRefreshSchedule = async () => {
    try {
      await refreshSessions();
      setSuccessModal({
        isOpen: true,
        title: 'Schedule Refreshed',
        data: { message: 'Your schedule has been updated' }
      });
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not refresh schedule' }
      });
    }
  };

  const handleClearSchedule = async () => {
    try {
      const sessions = await fetchSessions();
      if (!sessions.length) {
        setSuccessModal({
          isOpen: true,
          title: 'No Sessions',
          data: { message: 'There are no sessions to clear' }
        });
        return;
      }

      const deletePromises = sessions
        .filter(s => s.id)
        .map(session =>
          authFetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${session.id}`, {
            method: 'DELETE'
          })
        );

      await Promise.all(deletePromises);
      setSessions([]);

      setSuccessModal({
        isOpen: true,
        title: 'Schedule Cleared',
        data: { message: `${sessions.length} session(s) have been removed` }
      });
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not clear schedule. Please try again.' }
      });
    }
  };

  return {
    handlePlannedSessionSubmit,
    handlePlanScheduleSubmit,
    handleRefreshSchedule,
    handleClearSchedule,
  };
}
