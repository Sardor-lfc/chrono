"use client";

import { SessionFormData, PlannedSessionFormData, PlanScheduleFormData } from "../types";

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
  fetchSessions
}: PlaceholderHandlersDeps) {

  const handlePlannedSessionSubmit = async (data: PlannedSessionFormData) => {
    try {
      const today = new Date().toISOString().split('T')[0];

      const sessionData = {
        entryDate: today,
        startTime: data.startTime,
        endTime: data.endTime,
        type: data.title || data.type
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sessionData),
      });

      if (!response.ok) {
        throw new Error(`Failed to create planned session: ${response.status}`);
      }

      await fetchSessions();
      setSuccessModal({
        isOpen: true,
        title: 'Planned Session Added',
        data: { message: `Session "${data.title}" has been scheduled` }
      });
    } catch (err) {
      console.error('Error creating planned session:', err);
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
      const existingPlans = JSON.parse(localStorage.getItem('chrono_schedule_plans') || '[]');
      existingPlans.push({
        id: Date.now(),
        description: data.description,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('chrono_schedule_plans', JSON.stringify(existingPlans));

      setSuccessModal({
        isOpen: true,
        title: 'Schedule Plan Saved',
        data: { message: 'Your schedule plan has been saved' }
      });
    } catch (err) {
      console.error('Error saving schedule plan:', err);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save schedule plan' }
      });
    }
  };

  const handleRefreshSchedule = async () => {
    try {
      await fetchSessions();
      setSuccessModal({
        isOpen: true,
        title: 'Schedule Refreshed',
        data: { message: 'Your schedule has been updated' }
      });
    } catch (err) {
      console.error('Error refreshing schedule:', err);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not refresh schedule' }
      });
    }
  };

  const handleClearSchedule = async () => {
    try {
      // fetch current sessions first
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions`);
      if (!response.ok) {
        throw new Error('Failed to fetch sessions');
      }

      const sessions = await response.json();
      if (!Array.isArray(sessions) || sessions.length === 0) {
        setSuccessModal({
          isOpen: true,
          title: 'No Sessions',
          data: { message: 'There are no sessions to clear' }
        });
        return;
      }

      // delete all sessions
      const deletePromises = sessions
        .filter((s: any) => s.id)
        .map((session: any) =>
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${session.id}`, {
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
      console.error('Error clearing schedule:', err);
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
