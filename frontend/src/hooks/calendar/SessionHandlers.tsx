"use client";

import { SessionFormData } from "@/types/calendar-types";

export function useSessionHandlers(
  setSessions: React.Dispatch<React.SetStateAction<SessionFormData[]>>,
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>,
  setShowSessionForm: React.Dispatch<React.SetStateAction<boolean>>,
  setEditingSession: React.Dispatch<React.SetStateAction<SessionFormData | null>>
) {
  
  // Function to fetch sessions from backend
  const fetchSessions = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions`);
      if (response.ok) {
        const sessionsData = await response.json();
        setSessions(sessionsData);
      }
    } catch (error) {
      console.error('Error fetching sessions:', error);
    }
  };
  
  const handleSessionSubmit = async (data: SessionFormData) => {
    try {
      console.log('Session submission started:', data);
      
      if (data.id) {
        // Update existing session
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          // Refresh data from backend after successful update
          await fetchSessions();
          setSuccessModal({
            isOpen: true,
            title: 'Session Updated Successfully',
            data: { message: 'Session has been updated successfully' },
          });
        }
      } else {
        // Create new session
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          // Refresh data from backend after successful creation
          await fetchSessions();
          setSuccessModal({
            isOpen: true,
            title: 'Session Added Successfully',
            data: { message: 'Session has been added successfully' },
          });
        }
      }
      
      setShowSessionForm(false);
      setEditingSession(null);
    } catch (error) {
      console.error('Error submitting session:', error);
    }
  };

  const handleEditSession = (session: SessionFormData) => {
    setEditingSession(session);
    setShowSessionForm(true);
  };

  const handleDeleteSession = async (sessionId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${sessionId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Refresh data from backend after successful deletion
        await fetchSessions();
        setSuccessModal({
          isOpen: true,
          title: 'Session Deleted Successfully',
          data: { message: 'Session has been removed from your calendar' },
        });
      }
    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  return {
    handleSessionSubmit,
    handleEditSession,
    handleDeleteSession,
    fetchSessions, // Export for initial data loading
  };
} 