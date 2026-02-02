"use client";

import { authFetch } from "@/lib/api/fetchWithRetry";
import { ActivityFormData } from "../types";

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

  // grabs all activities from the backend
  const fetchActivities = async () => {
    try {
      const response = await authFetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities`);

      if (!response.ok) {
        throw new Error(`Failed to fetch activities: ${response.status}`);
      }

      const activitiesData = await response.json();
      setActivities(activitiesData);
    } catch (error) {
      console.error('Error fetching activities:', error);
      // show error to user so they know something went wrong
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not load activities. Please try again.' }
      });
    }
  };

  // creates or updates an activity
  const handleActivitySubmit = async (data: ActivityFormData) => {
    try {
      if (data.id) {
        // updating existing activity
        const response = await authFetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error(`Failed to update activity: ${response.status}`);
        }

        const updatedActivity = await response.json();
        await fetchActivities();
        setSuccessModal({
          isOpen: true,
          title: 'Activity Updated Successfully',
          data: {
            message: 'Activity has been updated successfully',
            timestamp: updatedActivity.updatedAt,
            id: updatedActivity.id
          },
        });
      } else {
        // creating new activity
        const response = await authFetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error(`Failed to create activity: ${response.status}`);
        }

        const savedActivity = await response.json();
        await fetchActivities();
        setSuccessModal({
          isOpen: true,
          title: 'Activity Added Successfully',
          data: {
            message: 'Activity has been added successfully',
            timestamp: savedActivity.createdAt,
            id: savedActivity.id
          },
        });
      }

      setShowActivityForm(false);
      setEditingActivity(null);
    } catch (error) {
      console.error('Error submitting activity:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save activity. Please try again.' }
      });
    }
  };

  // opens the form with activity data for editing
  const handleEditActivity = (activity: ActivityFormData) => {
    setEditingActivity(activity);
    setShowActivityForm(true);
  };

  // removes an activity from the system
  const handleDeleteActivity = async (activityId: number) => {
    try {
      const response = await authFetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities/${activityId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete activity: ${response.status}`);
      }

      await fetchActivities();
      setSuccessModal({
        isOpen: true,
        title: 'Activity Deleted Successfully',
        data: { message: 'Activity has been removed from your calendar' },
      });
    } catch (error) {
      console.error('Error deleting activity:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not delete activity. Please try again.' }
      });
    }
  };

  return {
    handleActivitySubmit,
    handleEditActivity,
    handleDeleteActivity,
    fetchActivities,
  };
}
