import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Shield, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import { SecuritySettings as SecuritySettingsType } from '../../types';
import QRCode from 'react-qr-code';
import { getTextColor, getSubtextColor, getBorderColor } from '../../utils/themeUtils';
import {
  getTwoFactorStatus,
  setupTwoFactor,
  disableTwoFactor,
  verifyTwoFactorCode,
} from '@/lib/api/security/securityApi';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface QRData {
  otpauthUrl: string;
  secret: string;
}

interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  accent: string;
}

interface TwoFactorAuthSectionProps {
  onUpdate: (settings: Partial<SecuritySettingsType>) => void;
  themeColors: ThemeColors;
}

const TwoFactorAuthSection: React.FC<TwoFactorAuthSectionProps> = ({ onUpdate, themeColors }) => {
  const { t } = useTranslation();
  const textColor = getTextColor(themeColors.background);
  const subtextColor = getSubtextColor(themeColors.background);
  const [enabled, setEnabled] = useState(false);
  const [qrData, setQrData] = useState<QRData | null>(null);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    checkStatus();
  }, []);

  const checkStatus = async () => {
    setLoading(true);
    try {
      const isEnabled = await getTwoFactorStatus();
      setEnabled(isEnabled);
      if (!isEnabled) {
        setQrData(null);
        setCode('');
      }
      onUpdate({ twoFactorEnabled: isEnabled });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to check 2FA status');
    } finally {
      setLoading(false);
    }
  };

  const toggle2FA = async () => {
    setToggling(true);
    try {
      if (enabled) {
        await disableTwoFactor();
        setEnabled(false);
        setQrData(null);
        setCode('');
        onUpdate({ twoFactorEnabled: false });
        toast.success(t.settings.security.twoFactorDisabled);
      } else {
        const data = await setupTwoFactor();
        setQrData(data);
        setEnabled(true);
        toast.success(t.settings.security.scanToFinish);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to toggle 2FA');
    } finally {
      setToggling(false);
    }
  };

  const verifyCode = async () => {
    if (code.length !== 6) {
      toast.error(t.settings.security.enterCodeFromApp);
      return;
    }

    setVerifying(true);
    try {
      await verifyTwoFactorCode(code);
      toast.success(t.settings.security.twoFactorEnabled);
      setQrData(null);
      setCode('');
      setEnabled(true);
      onUpdate({ twoFactorEnabled: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.settings.security.invalidCode);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <Card
      className="shadow-lg transition-colors"
      style={{
        backgroundColor: `${themeColors.background}e6`,
        borderColor: getBorderColor(themeColors.accent, '40'),
      }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 transition-colors" style={{ color: textColor }}>
          <Shield className="h-5 w-5" style={{ color: themeColors.primary }} />
          {t.settings.security.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${themeColors.primary}20` }}>
                  <Smartphone className="h-4 w-4" style={{ color: themeColors.primary }} />
                </div>
                <div>
                  <p className="font-medium transition-colors" style={{ color: textColor }}>
                    {t.settings.security.twoFactor}
                  </p>
                  <p className="text-sm transition-colors" style={{ color: subtextColor }}>
                    {t.settings.security.twoFactorDesc}
                  </p>
                </div>
              </div>
              <Switch checked={enabled} onCheckedChange={toggle2FA} disabled={loading || toggling} />
            </div>

            {enabled && qrData && (
              <div
                className="mt-4 p-4 rounded-lg border transition-colors"
                style={{
                  backgroundColor: `${themeColors.primary}10`,
                  borderColor: getBorderColor(themeColors.primary, '40'),
                }}
              >
                <p className="font-medium mb-2 transition-colors" style={{ color: textColor }}>
                  {t.settings.security.setupTwoFactor}
                </p>
                <p className="text-sm mb-3 transition-colors" style={{ color: subtextColor }}>
                  {t.settings.security.scanQrCode}
                </p>
                <div className="mb-3 p-4 bg-white border rounded flex justify-center">
                  <QRCode value={qrData.otpauthUrl} size={200} />
                </div>
                <p className="text-sm mb-3 transition-colors" style={{ color: subtextColor }}>
                  {t.settings.security.enterSecretManually}
                  <code
                    className="ml-1 px-2 py-1 rounded text-xs"
                    style={{ backgroundColor: `${themeColors.background}99` }}
                  >
                    {qrData.secret}
                  </code>
                </p>

                <div className="space-y-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={code}
                    onChange={e => {
                      const clean = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setCode(clean);
                    }}
                    placeholder={t.settings.security.enterCode}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors"
                    style={{
                      borderColor: getBorderColor(themeColors.accent, '60'),
                      backgroundColor: `${themeColors.background}99`,
                      color: textColor,
                    }}
                  />
                  <Button
                    onClick={verifyCode}
                    className="w-full text-white"
                    disabled={verifying || code.length !== 6}
                    style={{ backgroundColor: themeColors.primary }}
                  >
                    {verifying ? t.settings.security.verifying : t.settings.security.verify}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TwoFactorAuthSection;
