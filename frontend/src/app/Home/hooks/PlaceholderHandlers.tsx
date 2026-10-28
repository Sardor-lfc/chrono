"use client";

import { PlannedSessionFormData, PlanScheduleFormData } from "../types";
import { createActivity } from "@/lib/api/calendar/calendarApi";
import { createSchedulePlan } from "@/lib/api/planning/schedulePlansApi";

interface PlaceholderHandlersDeps {
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>;
  fetchActivities: () => Promise<void>;
}

export function usePlaceholderHandlers({
  setSuccessModal,
  fetchActivities
}: PlaceholderHandlersDeps) {

  const handlePlannedSessionSubmit = async (data: PlannedSessionFormData) => {
    try {
      const today = new Date().toISOString().split('T')[0];

      await createActivity({
        entryDate: today,
        startTime: data.startTime,
        endTime: data.endTime,
        category: data.title || data.type
      });

      await fetchActivities();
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
      await fetchActivities();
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

  return {
    handlePlannedSessionSubmit,
    handlePlanScheduleSubmit,
    handleRefreshSchedule,
  };
}
