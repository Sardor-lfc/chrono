import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Monitor, Globe, CheckCircle, XCircle } from 'lucide-react';
import { SessionData } from '@/lib/api/sessions/sessionApi';
import { getTextColor, getSubtextColor, getBorderColor } from '../../utils/themeUtils';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface SessionListProps {
  sessions: SessionData[];
  onRevokeSession: (sessionId: string) => void;
  themeColors: ThemeColors;
}

const SessionList: React.FC<SessionListProps> = ({ sessions, onRevokeSession, themeColors }) => {
  const { t } = useTranslation()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)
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
      <div className="text-center py-8" style={{ color: subtextColor }}>
        {t.settings.security.noSessions}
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
          themeColors={themeColors}
          textColor={textColor}
          subtextColor={subtextColor}
          t={t}
        />
      ))}
    </div>
  );
};

interface SessionItemProps {
  session: SessionData;
  onRevoke: (sessionId: string) => void;
  formatDate: (dateString: string) => string;
  themeColors: ThemeColors;
  textColor: string;
  subtextColor: string;
  t: any;
}

const SessionItem: React.FC<SessionItemProps> = ({ session, onRevoke, formatDate, themeColors, textColor, subtextColor, t }) => (
  <div
    className="flex items-center justify-between p-4 border rounded-lg transition-colors"
    style={{
      borderColor: getBorderColor(themeColors.accent, '40'),
      backgroundColor: `${themeColors.background}99`
    }}
  >
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-lg" style={{ backgroundColor: `${themeColors.primary}20` }}>
        <Monitor className="h-4 w-4" style={{ color: themeColors.primary }} />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <p className="font-medium" style={{ color: textColor }}>{session.device}</p>
          {session.isCurrent && (
            <Badge
              variant="outline"
              className="text-xs"
              style={{ borderColor: themeColors.accent, color: textColor }}
            >
              {t.settings.security.currentSession}
            </Badge>
          )}
        </div>
        <p className="text-sm" style={{ color: subtextColor }}>{session.browser}</p>
        <div className="flex items-center gap-4 text-xs" style={{ color: subtextColor }}>
          <span className="flex items-center gap-1">
            <Globe className="h-3 w-3" />
            {session.location}
          </span>
          <span>{t.settings.security.ip} {session.ipAddress}</span>
          <span>{t.settings.security.lastActive} {formatDate(session.lastActive)}</span>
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
          {t.settings.security.revoke}
        </Button>
      )}
    </div>
  </div>
);

export default SessionList;