"use client";

import { SessionFormData } from "../types";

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

  // loads all sessions from the backend
  const fetchSessions = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions`);

      // check if request was successful before parsing
      if (!response.ok) {
        throw new Error(`Failed to fetch sessions: ${response.status}`);
      }

      const sessionsData = await response.json();
      console.log('=== RAW SESSIONS FROM BACKEND ===', sessionsData);

      if (!Array.isArray(sessionsData)) {
        console.warn('Sessions response is not an array:', sessionsData);
        setSessions([]);
        return;
      }

      // map backend fields to frontend format
      const formattedSessions = sessionsData.map((session: any) => ({
        id: session.id,
        entryDate: session.entryDate || '',
        startTime: session.startTime || '',
        endTime: session.endTime || '',
        type: session.type || '',
        createdAt: session.createdAt,
      }));

      console.log('=== FORMATTED SESSIONS ===', formattedSessions);
      setSessions(formattedSessions);
    } catch (error) {
      console.error('Error fetching sessions:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not load sessions. Please try again.' }
      });
    }
  };

  // creates or updates a session
  const handleSessionSubmit = async (data: SessionFormData) => {
    try {
      if (data.id) {
        // updating existing session
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error(`Failed to update session: ${response.status}`);
        }

        await fetchSessions();
        setSuccessModal({
          isOpen: true,
          title: 'Session Updated Successfully',
          data: { message: 'Session has been updated successfully' },
        });
      } else {
        // creating new session
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error(`Failed to create session: ${response.status}`);
        }

        await fetchSessions();
        setSuccessModal({
          isOpen: true,
          title: 'Session Added Successfully',
          data: { message: 'Session has been added successfully' },
        });
      }

      setShowSessionForm(false);
      setEditingSession(null);
    } catch (error) {
      console.error('Error submitting session:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save session. Please try again.' }
      });
    }
  };

  // opens the form with session data for editing
  const handleEditSession = (session: SessionFormData) => {
    setEditingSession(session);
    setShowSessionForm(true);
  };

  // removes a session from the system
  const handleDeleteSession = async (sessionId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${sessionId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete session: ${response.status}`);
      }

      await fetchSessions();
      setSuccessModal({
        isOpen: true,
        title: 'Session Deleted Successfully',
        data: { message: 'Session has been removed from your calendar' },
      });
    } catch (error) {
      console.error('Error deleting session:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not delete session. Please try again.' }
      });
    }
  };

  return {
    handleSessionSubmit,
    handleEditSession,
    handleDeleteSession,
    fetchSessions,
  };
}
