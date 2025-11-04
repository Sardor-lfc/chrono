import { useState, useEffect } from 'react';
import { sessionApi, SessionData } from '@/lib/api/sessions/sessionApi';
import { sessionStorageManager } from '@/lib/utils/sessionStorage';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../constants';
import { getErrorMessage, logError } from '../utils';

/**
 * Manages user sessions and session revocation
 */
export const useSessions = () => {
  const [sessions, setSessions] = useState<SessionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Initialize sessions on mount
  useEffect(() => {
    initializeSessions();
  }, []);

  /**
   * Sets up and fetches all active sessions
   */
  const initializeSessions = async () => {
    const sessionId = sessionStorageManager.getCurrentSessionId();
    setCurrentSessionId(sessionId);
    await fetchSessions();
  };

  /**
   * Fetches and marks current session
   */
  const fetchSessions = async () => {
    try {
      setLoading(true);
      setError(null);
      const sessionsData = await sessionApi.fetchActiveSessions();
      const sessionsWithCurrent = sessionStorageManager.markSessionAsCurrent(
        sessionsData,
        currentSessionId
      );
      setSessions(sessionsWithCurrent);
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);
      logError('useSessions.fetchSessions', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Revokes specific session and refreshes list
   */
  const revokeSession = async (sessionId: string) => {
    try {
      setError(null);
      await sessionApi.revokeSession(sessionId);
      await fetchSessions();
      setSuccessMessage(SUCCESS_MESSAGES.SESSION_REVOKED);

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);
      logError('useSessions.revokeSession', err);
    }
  };

  /**
   * Revokes all sessions except current one
   */
  const revokeAllOtherSessions = async () => {
    if (!currentSessionId) {
      setError(ERROR_MESSAGES.SESSION_NOT_FOUND);
      return;
    }

    try {
      setError(null);
      await sessionApi.revokeAllOtherSessions(currentSessionId);
      await fetchSessions();
      setSuccessMessage(SUCCESS_MESSAGES.ALL_SESSIONS_REVOKED);

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);
      logError('useSessions.revokeAllOtherSessions', err);
    }
  };

  return {
    sessions,
    loading,
    error,
    successMessage,
    fetchSessions,
    revokeSession,
    revokeAllOtherSessions
  };
};