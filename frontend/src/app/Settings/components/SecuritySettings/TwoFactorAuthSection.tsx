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

interface QRData {
  otpauthUrl: string;
  secret: string;
}

interface TwoFactorAuthSectionProps {
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
}

const TwoFactorAuthSection: React.FC<TwoFactorAuthSectionProps> = ({ onUpdate }) => {
  const [enabled, setEnabled] = useState(false);
  const [qrData, setQrData] = useState<QRData | null>(null);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkTwoFactorStatus();
  }, []);

  const checkTwoFactorStatus = async () => {
    try {
      const session = await getSession();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/2fa/status`, {
        method: "GET",
        headers: {
          'Authorization': `Bearer ${session?.accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (res.ok) {
        const data = await res.json();
        setEnabled(data.twoFactorEnabled || false);
      }
    } catch (error) {
      console.error('Error checking 2FA status:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggle2FA = async () => {
    if (enabled) {
      try {
        const session = await getSession();
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/2fa/disable`, {
          method: "POST",
          headers: {
            'Authorization': `Bearer ${session?.accessToken}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          setEnabled(false);
          setQrData(null);
          setCode("");
          toast.success("Two-factor authentication disabled successfully.");
        } else {
          const errorMessage = await res.text();
          toast.error(errorMessage || "Failed to disable two-factor authentication. Please try again.");
        }
      } catch (error) {
        console.error('Error disabling 2FA:', error);
        toast.error('Something went wrong while disabling two-factor authentication. Please try again.');
      }
    } else {
      // Turn on 2FA
      try {
        const session = await getSession();
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/2fa/setup`, {
          method: "POST",
          headers: {
            'Authorization': `Bearer ${session?.accessToken}`,
            'Content-Type': 'application/json'
          }
        });

        if (!res.ok) {
          const errorMessage = await res.text();
          throw new Error(errorMessage || 'Failed to start two-factor authentication setup.');
        }

        const data = await res.json();
        setQrData(data); // contains otpauthUrl & secret
        setEnabled(true);
        toast.success("Two-factor authentication setup started. Scan the QR code and verify to finish.");
      } catch (error) {
        console.error('Error setting up 2FA:', error);
        toast.error('Unable to start two-factor authentication setup. Please try again.');
      }
    }
  };

  const verifyCode = async () => {
    try {
      const session = await getSession();
      console.log('Verifying code:', code);
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/2fa/verify`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          'Authorization': `Bearer ${session?.accessToken}`
        },
        body: JSON.stringify({ code }),
      });

      const responseText = await res.text();
      console.log('Response status:', res.status);
      console.log('Response body:', responseText);

      if (res.ok) {
        toast.success("Two-factor authentication enabled successfully.");
        // Hide QR section or update UI
        setQrData(null);
        setCode("");
      } else {
        toast.error(responseText || "Invalid code. Please try again.");
      }
    } catch (error) {
      console.error('Error verifying 2FA code:', error);
      toast.error('Something went wrong while verifying your code. Please try again.');
    }
  };

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Security Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Smartphone className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-600">Add an extra layer of security</p>
                </div>
              </div>
              <Switch
                checked={enabled}
                onCheckedChange={toggle2FA}
                disabled={loading}
              />
            </div>

            {enabled && qrData && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="font-medium mb-2">Setup Two-Factor Authentication</p>
                <p className="text-sm text-gray-600 mb-3">Scan this QR code:</p>
                <div className="mb-3 p-4 bg-white border rounded flex justify-center">
                  <QRCode value={qrData.otpauthUrl} size={200} />
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Or enter this secret manually: 
                  <code className="ml-1 px-2 py-1 bg-gray-100 rounded text-xs">{qrData.secret}</code>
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <Button onClick={verifyCode} className="w-full">
                    Verify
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