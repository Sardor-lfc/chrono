class SessionStorageManager {
  private readonly SESSION_ID_KEY = 'sessionId';

  getCurrentSessionId(): string | null {
    return sessionStorage.getItem(this.SESSION_ID_KEY) || 
           localStorage.getItem(this.SESSION_ID_KEY);
  }

  setCurrentSessionId(sessionId: string): void {
    sessionStorage.setItem(this.SESSION_ID_KEY, sessionId);
    localStorage.setItem(this.SESSION_ID_KEY, sessionId);
  }

  clearCurrentSessionId(): void {
    sessionStorage.removeItem(this.SESSION_ID_KEY);
    localStorage.removeItem(this.SESSION_ID_KEY);
  }

  markSessionAsCurrent(sessions: any[], currentSessionId: string | null) {
    return sessions.map(session => ({
      ...session,
      isCurrent: session.id === currentSessionId
    }));
  }
}

export const sessionStorageManager = new SessionStorageManager();