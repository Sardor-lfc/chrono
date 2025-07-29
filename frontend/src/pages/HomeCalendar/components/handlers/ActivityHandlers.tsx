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
  
  const handleActivitySubmit = async (data: ActivityFormData) => {
    try {
      console.log('Activity submission started:', data);
      
      if (data.id) {
        // Update existing activity
        const response = await fetch(`http://localhost:8080/api/activities/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const updatedActivity = await response.json();
          setActivities(prev => prev.map(activity => 
            activity.id === data.id ? updatedActivity : activity
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Activity Updated Successfully',
            data: updatedActivity,
          });
        }
      } else {
        // Create new activity
        const response = await fetch('http://localhost:8080/api/activities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const newActivity = await response.json();
          setActivities(prev => [...prev, newActivity]);
          setSuccessModal({
            isOpen: true,
            title: 'Activity Added Successfully',
            data: newActivity,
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
      const response = await fetch(`http://localhost:8080/api/activities/${activityId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setActivities(prev => prev.filter(activity => activity.id !== activityId));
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
  };
} 