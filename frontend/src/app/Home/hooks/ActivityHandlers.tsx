"use client";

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

  const fetchActivities = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities`);
      if (response.ok) {
        const activitiesData = await response.json();
        setActivities(activitiesData);
      }
    } catch (error) {
      console.error('Error fetching activities:', error);
    }
  };

  const handleActivitySubmit = async (data: ActivityFormData) => {
    try {
      if (data.id) {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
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
        }
      } else {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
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
      }

      setShowActivityForm(false);
      setEditingActivity(null);
    } catch (error) {
      console.error('Error submitting activity:', error);
    }
  };

  const handleEditActivity = (activity: ActivityFormData) => {
    setEditingActivity(activity);
    setShowActivityForm(true);
  };

  const handleDeleteActivity = async (activityId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities/${activityId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchActivities();
        setSuccessModal({
          isOpen: true,
          title: 'Activity Deleted Successfully',
          data: { message: 'Activity has been removed from your calendar' },
        });
      }
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  return {
    handleActivitySubmit,
    handleEditActivity,
    handleDeleteActivity,
    fetchActivities,
  };
}
