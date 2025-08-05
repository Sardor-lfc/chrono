import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Monitor, Globe, CheckCircle, XCircle } from 'lucide-react';
import { SessionData } from '@/lib/api/sessions/sessionApi';

interface SessionListProps {
  sessions: SessionData[];
  onRevokeSession: (sessionId: string) => void;
}

const SessionList: React.FC<SessionListProps> = ({ sessions, onRevokeSession }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (sessions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No active sessions found
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sessions.map((session) => (
        <SessionItem
          key={session.id}
          session={session}
          onRevoke={onRevokeSession}
          formatDate={formatDate}
        />
      ))}
    </div>
  );
};

interface SessionItemProps {
  session: SessionData;
  onRevoke: (sessionId: string) => void;
  formatDate: (dateString: string) => string;
}

const SessionItem: React.FC<SessionItemProps> = ({ session, onRevoke, formatDate }) => (
  <div className="flex items-center justify-between p-4 border rounded-lg">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-gray-100 rounded-lg">
        <Monitor className="h-4 w-4 text-gray-600" />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <p className="font-medium">{session.device}</p>
          {session.isCurrent && (
            <Badge variant="outline" className="text-xs">Current</Badge>
          )}
        </div>
        <p className="text-sm text-gray-600">{session.browser}</p>
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Globe className="h-3 w-3" />
            {session.location}
          </span>
          <span>IP: {session.ipAddress}</span>
          <span>Last active: {formatDate(session.lastActive)}</span>
        </div>
      </div>
    </div>
    
    <div className="flex items-center gap-2">
      {session.isCurrent ? (
        <CheckCircle className="h-5 w-5 text-green-500" />
      ) : (
        <Button 
          variant="outline" 
          size="sm" 
          className="text-red-600 hover:text-red-700"
          onClick={() => onRevoke(session.id)}
        >
          <XCircle className="h-4 w-4 mr-1" />
          Revoke
        </Button>
      )}
    </div>
  </div>
);

export default SessionList;