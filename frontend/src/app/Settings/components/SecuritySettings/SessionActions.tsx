import React from 'react';
import { Button } from '@/components/ui/button';
import { XCircle, RefreshCw } from 'lucide-react';
import { getBorderColor, getTextColor } from '../../utils/themeUtils';

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface SessionActionsProps {
  sessionsCount: number;
  loading: boolean;
  onRefresh: () => void;
  onRevokeAllOthers: () => void;
  themeColors: ThemeColors;
}

const SessionActions: React.FC<SessionActionsProps> = ({
  sessionsCount,
  loading,
  onRefresh,
  onRevokeAllOthers,
  themeColors
}) => {
  const textColor = getTextColor(themeColors.background);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          disabled={loading}
          style={{
            borderColor: themeColors.accent,
            color: textColor
          }}
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      {sessionsCount > 1 && (
        <div className="pt-4 border-t" style={{ borderColor: getBorderColor(themeColors.accent, '30') }}>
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