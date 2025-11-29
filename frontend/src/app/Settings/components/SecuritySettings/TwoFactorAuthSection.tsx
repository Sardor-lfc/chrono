import React, { useState, useEffect } from 'react'
import { getSession } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  Shield,
  Smartphone
} from 'lucide-react'
import { toast } from 'sonner'
import { SecuritySettings as SecuritySettingsType } from '../../types'
import QRCode from 'react-qr-code'
import { getTextColor, getSubtextColor, getBorderColor } from '../../utils/themeUtils'

interface QRData {
  otpauthUrl: string;
  secret: string;
}

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface TwoFactorAuthSectionProps {
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
  themeColors: ThemeColors
}

const SESSION_EXPIRED_ERROR = 'SESSION_EXPIRED';

const getAccessToken = async () => {
  const session = await getSession();
  const token = session?.accessToken as string | undefined;

  if (!token) {
    throw new Error(SESSION_EXPIRED_ERROR);
  }

  return token;
};

const getErrorMessageFromResponse = async (
  response: Response,
  fallback: string
) => {
  const text = await response.text();

  if (!text) {
    return fallback || `Request failed with status ${response.status}`;
  }

  try {
    const data = JSON.parse(text);

    if (typeof data === 'string') {
      return data;
    }

    if (data && typeof data === 'object') {
      if ('message' in data && typeof (data as { message?: unknown }).message === 'string') {
        return (data as { message: string }).message;
      }

      if ('error' in data && typeof (data as { error?: unknown }).error === 'string') {
        return (data as { error: string }).error;
      }
    }
  } catch {
    return text;
  }

  return text;
};

const getErrorMessageFromUnknown = (error: unknown, fallback: string) => {
  if (error instanceof Error && error.message === SESSION_EXPIRED_ERROR) {
    return 'Your session has expired. Please sign in again.';
  }

  return fallback;
};

const TwoFactorAuthSection: React.FC<TwoFactorAuthSectionProps> = ({ onUpdate, themeColors }) => {
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)
  const [enabled, setEnabled] = useState(false);
  const [qrData, setQrData] = useState<QRData | null>(null);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    void checkTwoFactorStatus();
  }, []);

  const checkTwoFactorStatus = async () => {
    setLoading(true);

    try {
      const token = await getAccessToken();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/2fa/status`, {
        method: "GET",
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!res.ok) {
        const message = await getErrorMessageFromResponse(res, "Unable to load your two-factor authentication status. Please try again.");
        toast.error(message);
        return;
      }

      const data = await res.json();
      const isEnabled = Boolean(data.twoFactorEnabled);

      setEnabled(isEnabled);

      if (!isEnabled) {
        setQrData(null);
        setCode("");
      }

      onUpdate({ twoFactorEnabled: isEnabled });
    } catch (error) {
      toast.error(getErrorMessageFromUnknown(error, "Unable to load your two-factor authentication status. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const toggle2FA = async () => {
    setToggling(true);

    try {
      const token = await getAccessToken();

      if (enabled) {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/2fa/disable`, {
          method: "POST",
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!res.ok) {
          const message = await getErrorMessageFromResponse(res, "Failed to disable two-factor authentication. Please try again.");
          toast.error(message);
          return;
        }

        setEnabled(false);
        setQrData(null);
        setCode("");
        onUpdate({ twoFactorEnabled: false });
        toast.success("Two-factor authentication disabled successfully.");
        return;
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/2fa/setup`, {
        method: "POST",
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!res.ok) {
        const message = await getErrorMessageFromResponse(res, "Failed to start two-factor authentication setup.");
        toast.error(message);
        return;
      }

      const data = (await res.json()) as QRData;
      setQrData(data); // contains otpauthUrl & secret
      setEnabled(true);
      toast.success("Two-factor authentication setup started. Scan the QR code and verify to finish.");
    } catch (error) {
      const fallback = enabled
        ? "Something went wrong while disabling two-factor authentication. Please try again."
        : "Unable to start two-factor authentication setup. Please try again.";
      toast.error(getErrorMessageFromUnknown(error, fallback));
    } finally {
      setToggling(false);
    }
  };

  const verifyCode = async () => {
    if (code.length !== 6) {
      toast.error("Enter the 6-digit code generated by your authenticator app.");
      return;
    }

    setVerifying(true);

    try {
      const token = await getAccessToken();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/2fa/verify`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ code }),
      });

      if (res.ok) {
        toast.success("Two-factor authentication enabled successfully.");
        // Hide QR section or update UI
        setQrData(null);
        setCode("");
        setEnabled(true);
        onUpdate({ twoFactorEnabled: true });
        return;
      }

      const message = await getErrorMessageFromResponse(res, "Invalid code. Please try again.");
      toast.error(message);
    } catch (error) {
      toast.error(getErrorMessageFromUnknown(error, "Something went wrong while verifying your code. Please try again."));
    } finally {
      setVerifying(false);
    }
  };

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
          <Shield className="h-5 w-5" style={{ color: themeColors.primary }} />
          Security Settings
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
                  <p className="font-medium transition-colors" style={{ color: textColor }}>Two-Factor Authentication</p>
                  <p className="text-sm transition-colors" style={{ color: subtextColor }}>Add an extra layer of security</p>
                </div>
              </div>
              <Switch
                checked={enabled}
                onCheckedChange={toggle2FA}
                disabled={loading || toggling}
              />
            </div>

            {enabled && qrData && (
              <div
                className="mt-4 p-4 rounded-lg border transition-colors"
                style={{
                  backgroundColor: `${themeColors.primary}10`,
                  borderColor: getBorderColor(themeColors.primary, '40')
                }}
              >
                <p className="font-medium mb-2 transition-colors" style={{ color: textColor }}>Setup Two-Factor Authentication</p>
                <p className="text-sm mb-3 transition-colors" style={{ color: subtextColor }}>Scan this QR code:</p>
                <div className="mb-3 p-4 bg-white border rounded flex justify-center">
                  <QRCode value={qrData.otpauthUrl} size={200} />
                </div>
                <p className="text-sm mb-3 transition-colors" style={{ color: subtextColor }}>
                  Or enter this secret manually:
                  <code className="ml-1 px-2 py-1 rounded text-xs" style={{ backgroundColor: `${themeColors.background}99` }}>{qrData.secret}</code>
                </p>

                <div className="space-y-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={code}
                    onChange={(e) => {
                      // Remove any non-digit characters and limit to 6 digits
                      const cleanCode = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setCode(cleanCode);
                    }}
                    placeholder="Enter 6-digit code"
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors"
                    style={{
                      borderColor: getBorderColor(themeColors.accent, '60'),
                      backgroundColor: `${themeColors.background}99`,
                      color: textColor
                    }}
                  />
                  <Button
                    onClick={verifyCode}
                    className="w-full text-white"
                    disabled={verifying || code.length !== 6}
                    style={{ backgroundColor: themeColors.primary }}
                  >
                    {verifying ? "Verifying..." : "Verify"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default TwoFactorAuthSection 