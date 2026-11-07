"use client";

import {
  fetchActivities as apiFetchActivities,
  createActivity,
  updateActivity,
  deleteActivity,
} from "@/lib/api/calendar/calendarApi";
import { ActivityFormData } from "../types";

// this hook shows its own error modal, so no toast, and no retry so a failed save can't double post
const OWN_ERRORS = { showToast: false, maxRetries: 0 };

export function useActivityHandlers(
  setActivities: React.Dispatch<React.SetStateAction<ActivityFormData[]>>,
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>,
  setShowActivityForm: React.Dispatch<React.SetStateAction<boolean>>,
  setEditingActivity: React.Dispatch<React.SetStateAction<ActivityFormData | null>>
) {
  const showError = (message: string) =>
    setSuccessModal({ isOpen: true, title: 'Error', data: { message } });

  const fetchActivities = async () => {
    try {
      setActivities((await apiFetchActivities(OWN_ERRORS)) as ActivityFormData[]);
    } catch (err) {
      console.error('Error fetching activities:', err);
      showError('Could not load activities. Please try again.');
    }
  };

  const handleActivitySubmit = async (data: ActivityFormData) => {
    try {
      if (data.id) {
        const updated = await updateActivity(data.id, data, OWN_ERRORS);
        await fetchActivities();
        setSuccessModal({
          isOpen: true,
          title: 'Activity Updated Successfully',
          data: {
            message: 'Activity has been updated successfully',
            timestamp: updated.updatedAt,
            id: updated.id
          },
        });
      } else {
        const saved = await createActivity(data, OWN_ERRORS);
        await fetchActivities();
        setSuccessModal({
          isOpen: true,
          title: 'Activity Added Successfully',
          data: {
            message: 'Activity has been added successfully',
            timestamp: saved.createdAt,
            id: saved.id
          },
        });
      }

      setShowActivityForm(false);
      setEditingActivity(null);
    } catch (err) {
      console.error('Error submitting activity:', err);
      showError('Could not save activity. Please try again.');
    }
  };

  const handleEditActivity = (activity: ActivityFormData) => {
    setEditingActivity(activity);
    setShowActivityForm(true);
  };

  const handleDeleteActivity = async (activityId: number) => {
    try {
      await deleteActivity(activityId);
      await fetchActivities();
      setSuccessModal({
        isOpen: true,
        title: 'Activity Deleted Successfully',
        data: { message: 'Activity has been removed from your calendar' },
      });
    } catch (err) {
      console.error('Error deleting activity:', err);
      showError('Could not delete activity. Please try again.');
    }
  };

  return {
    handleActivitySubmit,
    handleEditActivity,
    handleDeleteActivity,
    fetchActivities,
  };
}
