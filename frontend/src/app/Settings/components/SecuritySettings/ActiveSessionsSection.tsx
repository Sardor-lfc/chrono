import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Monitor, RefreshCw } from 'lucide-react'
import { SecuritySettings as SecuritySettingsType } from '../../types'
import { useSessions } from '../../hooks/useSessions'
import SessionList from './SessionList'
import SessionActions from './SessionActions'

interface ActiveSessionsSectionProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
}

const ActiveSessionsSection: React.FC<ActiveSessionsSectionProps> = ({ securitySettings, onUpdate }) => {
  const { sessions, loading, fetchSessions, revokeSession, revokeAllOtherSessions } = useSessions();

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Monitor className="h-5 w-5" />
          Active Sessions
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <LoadingState />
        ) : (
          <>
            <SessionList 
              sessions={sessions} 
              onRevokeSession={revokeSession} 
            />
            <SessionActions
              sessionsCount={sessions.length}
              loading={loading}
              onRefresh={fetchSessions}
              onRevokeAllOthers={revokeAllOtherSessions}
            />
          </>
        )}
      </CardContent>
    </Card>
  );
};

const LoadingState = () => (
  <div className="flex items-center justify-center py-8">
    <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
    <span className="ml-2 text-gray-500">Loading sessions...</span>
  </div>
);

export default ActiveSessionsSection; 