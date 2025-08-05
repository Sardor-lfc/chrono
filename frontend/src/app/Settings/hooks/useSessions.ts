import { useState, useEffect } from 'react';
import { sessionApi, SessionData } from '@/lib/api/sessions/sessionApi';
import { sessionStorageManager } from '@/lib/utils/sessionStorage';

export const useSessions = () => {
  const [sessions, setSessions] = useState<SessionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);

  useEffect(() => {
    initializeSessions();
  }, []);

  const initializeSessions = async () => {
    const sessionId = sessionStorageManager.getCurrentSessionId();
    setCurrentSessionId(sessionId);
    await fetchSessions();
  };

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const sessionsData = await sessionApi.fetchActiveSessions();
      const sessionsWithCurrent = sessionStorageManager.markSessionAsCurrent(
        sessionsData, 
        currentSessionId
      );
      setSessions(sessionsWithCurrent);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
      showError('Failed to load sessions');
    } finally {
      setLoading(false);
    }
  };

  const revokeSession = async (sessionId: string) => {
    try {
      await sessionApi.revokeSession(sessionId);
      await fetchSessions();
      showSuccess('Session revoked successfully');
    } catch (error) {
      console.error('Failed to revoke session:', error);
      showError('Failed to revoke session');
    }
  };

  const revokeAllOtherSessions = async () => {
    if (!currentSessionId) {
      showError('Current session not found');
      return;
    }

    try {
      await sessionApi.revokeAllOtherSessions(currentSessionId);
      await fetchSessions();
      showSuccess('All other sessions revoked successfully');
    } catch (error) {
      console.error('Failed to revoke other sessions:', error);
      showError('Failed to revoke other sessions');
    }
  };

  const showError = (message: string) => {
    alert(message);
  };

  const showSuccess = (message: string) => {
    console.log(message);
  };

  return {
    sessions,
    loading,
    fetchSessions,
    revokeSession,
    revokeAllOtherSessions
  };
};