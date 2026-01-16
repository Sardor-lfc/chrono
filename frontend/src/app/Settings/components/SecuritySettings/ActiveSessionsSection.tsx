import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Monitor, RefreshCw } from 'lucide-react'
import { SecuritySettings as SecuritySettingsType } from '../../types'
import { useSessions } from '../../hooks/useSessions'
import SessionList from './SessionList'
import SessionActions from './SessionActions'
import { getTextColor, getSubtextColor, getBorderColor } from '../../utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface ActiveSessionsSectionProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
  themeColors: ThemeColors
}

const ActiveSessionsSection: React.FC<ActiveSessionsSectionProps> = ({ securitySettings, onUpdate, themeColors }) => {
  const { t } = useTranslation()
  const { sessions, loading, fetchSessions, revokeSession, revokeAllOtherSessions } = useSessions();
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  return (
    <Card
      className="shadow-lg transition-colors"
      style={{
        backgroundColor: `${themeColors.background}e6`,
        borderColor: getBorderColor(themeColors.accent, '40')
      }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 transition-colors" style={{ color: textColor }}>
          <Monitor className="h-5 w-5" style={{ color: themeColors.primary }} />
          {t.settings.security.activeSessions}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <LoadingState textColor={textColor} accentColor={themeColors.accent} loadingText={t.settings.security.loadingSessions} />
        ) : (
          <>
            <SessionList
              sessions={sessions}
              onRevokeSession={revokeSession}
              themeColors={themeColors}
            />
            <SessionActions
              sessionsCount={sessions.length}
              loading={loading}
              onRefresh={fetchSessions}
              onRevokeAllOthers={revokeAllOtherSessions}
              themeColors={themeColors}
            />
          </>
        )}
      </CardContent>
    </Card>
  );
};

const LoadingState = ({ textColor, accentColor, loadingText }: { textColor: string, accentColor: string, loadingText: string }) => (
  <div className="flex items-center justify-center py-8">
    <RefreshCw className="h-6 w-6 animate-spin" style={{ color: accentColor }} />
    <span className="ml-2" style={{ color: textColor }}>{loadingText}</span>
  </div>
);

export default ActiveSessionsSection; 