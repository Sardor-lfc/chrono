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
  
  const handleSessionSubmit = async (data: SessionFormData) => {
    try {
      console.log('Session submission started:', data);
      
      if (data.id) {
        // Update existing session
        const response = await fetch(`http://localhost:8080/api/sessions/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const updatedSession = await response.json();
          setSessions(prev => prev.map(session => 
            session.id === data.id ? updatedSession : session
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Session Updated Successfully',
            data: updatedSession,
          });
        }
      } else {
        // Create new session
        const response = await fetch('http://localhost:8080/api/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const newSession = await response.json();
          setSessions(prev => [...prev, newSession]);
          setSuccessModal({
            isOpen: true,
            title: 'Session Added Successfully',
            data: newSession,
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
      const response = await fetch(`http://localhost:8080/api/sessions/${sessionId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setSessions(prev => prev.filter(session => session.id !== sessionId));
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
  };
} 