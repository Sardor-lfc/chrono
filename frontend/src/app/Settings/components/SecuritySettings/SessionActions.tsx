import React from 'react';
import { Button } from '@/components/ui/button';
import { XCircle, RefreshCw } from 'lucide-react';

interface SessionActionsProps {
  sessionsCount: number;
  loading: boolean;
  onRefresh: () => void;
  onRevokeAllOthers: () => void;
}

const SessionActions: React.FC<SessionActionsProps> = ({
  sessionsCount,
  loading,
  onRefresh,
  onRevokeAllOthers
}) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          disabled={loading}
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </div>
      
      {sessionsCount > 1 && (
        <div className="pt-4 border-t">
          <Button 
            variant="outline" 
            className="w-full text-red-600 hover:text-red-700"
            onClick={onRevokeAllOthers}
          >
            <XCircle className="h-4 w-4 mr-2" />
            Revoke All Other Sessions
          </Button>
        </div>
      )}
    </div>
  );
};

export default SessionActions;