"use client";

import { ActivityFormData } from "@/types/calendar-types";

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
  
  // Function to fetch activities from backend
  const fetchActivities = async () => {
    try {
      const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/activities');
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
      console.log('Activity submission started:', data);
      
      if (data.id) {
        // Update existing activity
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const updatedActivity = await response.json();
          // Refresh data from backend after successful update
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
        // Create new activity
        const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/activities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const savedActivity = await response.json();
          // Refresh data from backend after successful creation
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
        // Refresh data from backend after successful deletion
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
    fetchActivities, // Export for initial data loading
  };
} 